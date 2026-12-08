import {describe, expect, it} from 'vitest';
import {http, HttpResponse} from 'msw';
import {createAuthClient} from '@api/axiosHttpClient';
import {apiUrl} from '@constants/apiEndpoints';
import {GENERAL_ERROR_MSGS} from '@constants/errorMessages';
import {server} from '@src/testUtils/mswServer';
import {ApiError, isApiErrorWithStatus} from '@api/apiError';

const endpoint = `${apiUrl}ping`;

describe('createAuthClient', () => {
    it('unwraps the response data on success', async () => {
        server.use(
            http.get(endpoint, () =>
                HttpResponse.json({success: true, message: '', data: {ok: true}})
            )
        );

        const result = await createAuthClient().get<{
            success: boolean;
            message: string;
            data: {ok: boolean};
        }>('ping');

        expect(result).toEqual({success: true, message: '', data: {ok: true}});
    });

    it('maps a 500 response to the generic "something went wrong" message', async () => {
        server.use(http.get(endpoint, () => new HttpResponse(null, {status: 500})));

        await expect(createAuthClient().get('ping')).rejects.toThrow(
            GENERAL_ERROR_MSGS.SOMETHING_WENT_WRONG
        );
    });

    it('surfaces the API-provided error message for a structured error response', async () => {
        server.use(
            http.get(endpoint, () =>
                HttpResponse.json(
                    {success: false, error: {message: 'Book not found'}},
                    {status: 404}
                )
            )
        );

        await expect(createAuthClient().get('ping')).rejects.toThrow('Book not found');
    });

    it('maps any 5xx response (not only 500) to the generic message', async () => {
        server.use(http.get(endpoint, () => new HttpResponse(null, {status: 503})));

        await expect(createAuthClient().get('ping')).rejects.toThrow(
            GENERAL_ERROR_MSGS.SOMETHING_WENT_WRONG
        );
    });

    it('throws an ApiError that keeps the HTTP status', async () => {
        server.use(
            http.get(endpoint, () =>
                HttpResponse.json(
                    {success: false, error: {message: 'Review not found'}},
                    {status: 404}
                )
            )
        );

        const error = await createAuthClient()
            .get('ping')
            .catch((caught: unknown) => caught);

        expect(error).toBeInstanceOf(ApiError);
        expect(isApiErrorWithStatus(error, 404)).toBe(true);
        expect(isApiErrorWithStatus(error, 400)).toBe(false);
    });

    it('sends a PATCH request with the body and unwraps the response', async () => {
        let receivedBody: unknown;
        server.use(
            http.patch(endpoint, async ({request}) => {
                receivedBody = await request.json();
                return HttpResponse.json({success: true, message: '', data: {ok: true}});
            })
        );

        const result = await createAuthClient().patch('ping', {rating: 5});

        expect(receivedBody).toEqual({rating: 5});
        expect(result).toEqual({success: true, message: '', data: {ok: true}});
    });

    it('falls back to the unknown error message when the response has no structured error', async () => {
        server.use(http.get(endpoint, () => HttpResponse.json({oops: true}, {status: 400})));

        await expect(createAuthClient().get('ping')).rejects.toThrow(
            GENERAL_ERROR_MSGS.UNKNOWN_ERROR
        );
    });

    it('falls back to the unknown error message on a network error', async () => {
        server.use(http.get(endpoint, () => HttpResponse.error()));

        await expect(createAuthClient().get('ping')).rejects.toThrow(
            GENERAL_ERROR_MSGS.UNKNOWN_ERROR
        );
    });
});
