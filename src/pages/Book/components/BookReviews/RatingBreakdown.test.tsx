import {beforeEach, describe, expect, it, vi} from 'vitest';
import {screen, waitFor, within} from '@testing-library/react';
import {ApiError} from '@api/apiError';
import * as reviewsApi from '@pages/Book/components/BookReviews/bookReviews.api';
import {
    BOOK_REVIEWS_TEXTS,
    MY_REVIEW_TEXTS,
    REVIEWS_PAGE_LIMIT,
} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    API_BOOK_ID,
    CURRENT_USER_ID,
    makePage,
    makeReview,
    makeReviews,
    makeSummary,
    renderBookReviews,
    resetReviewsApiMocks,
} from '@pages/Book/components/BookReviews/bookReviews.testUtils';
import {StarRating} from '@pages/Book/components/BookReviews/bookReviews.interfaces';

vi.mock('@pages/Book/components/BookReviews/bookReviews.api');

const api = vi.mocked(reviewsApi);
const breakdown = () => screen.findByRole('group', {name: BOOK_REVIEWS_TEXTS.RATING_BREAKDOWN});
const bar = (stars: StarRating, count: number) =>
    screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.FILTER_BY_STARS(stars, count)});

describe('RatingBreakdown', () => {
    beforeEach(() => {
        resetReviewsApiMocks();
        api.getBookReviews.mockResolvedValue(makePage(makeReviews(1, 2)));
    });

    it('shows one bar per star level, 5 stars first, with the average and the total', async () => {
        api.getReviewSummary.mockResolvedValue(makeSummary([4, 5, 2, 0, 1]));
        renderBookReviews();

        const bars = within(await breakdown()).getAllByRole('button');
        expect(bars.map((item) => item.textContent)).toEqual([
            '5 stars4',
            '4 stars5',
            '3 stars2',
            '2 stars0',
            '1 star1',
        ]);
        expect(screen.getByText('3.9')).toBeInTheDocument();
        expect(screen.getByText(BOOK_REVIEWS_TEXTS.TOTAL_REVIEWS(12))).toBeInTheDocument();
        expect(api.getReviewSummary).toHaveBeenCalledWith(API_BOOK_ID);
    });

    it('shows five empty bars when the book has no reviews', async () => {
        api.getReviewSummary.mockResolvedValue(makeSummary());
        api.getBookReviews.mockResolvedValue(makePage([]));
        renderBookReviews();

        expect(within(await breakdown()).getAllByRole('button')).toHaveLength(5);
        expect(bar(5, 0)).toBeInTheDocument();
        expect(screen.getByText(BOOK_REVIEWS_TEXTS.NO_REVIEWS_YET)).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('filters the list by the clicked bar and clears the filter on a second click', async () => {
        api.getReviewSummary.mockResolvedValue(makeSummary([4, 5, 2, 0, 1]));
        const {user} = renderBookReviews();
        await breakdown();

        await user.click(bar(4, 5));
        await waitFor(() =>
            expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
                page: 1,
                limit: REVIEWS_PAGE_LIMIT,
                sort: 'newest',
                rating: 4,
            })
        );
        expect(bar(4, 5)).toHaveAttribute('aria-pressed', 'true');
        expect(bar(5, 4)).toHaveAttribute('aria-pressed', 'false');

        await user.click(bar(4, 5));
        await waitFor(() => expect(bar(4, 5)).toHaveAttribute('aria-pressed', 'false'));
        const [, lastParams] = api.getBookReviews.mock.lastCall ?? [];
        expect(lastParams).toEqual({
            page: 1,
            limit: REVIEWS_PAGE_LIMIT,
            rating: undefined,
            sort: 'newest',
        });
        expect(api.getReviewSummary).toHaveBeenCalledTimes(1);
    });

    it('reloads the summary after I post my review', async () => {
        const myReview = makeReview(50, {rating: 5, user: {id: CURRENT_USER_ID, username: 'me'}});
        api.getReviewSummary
            .mockResolvedValueOnce(makeSummary([0, 2, 0, 0, 0]))
            .mockResolvedValueOnce(makeSummary([1, 2, 0, 0, 0]));
        api.createReview.mockResolvedValue(myReview);
        const {user, pickRating} = renderBookReviews();
        await breakdown();
        expect(bar(5, 0)).toBeInTheDocument();

        pickRating(5);
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.SUBMIT_CREATE}));

        expect(
            await screen.findByRole('button', {name: BOOK_REVIEWS_TEXTS.FILTER_BY_STARS(5, 1)})
        ).toBeInTheDocument();
        expect(screen.getByText(BOOK_REVIEWS_TEXTS.TOTAL_REVIEWS(3))).toBeInTheDocument();
        expect(api.getReviewSummary).toHaveBeenCalledTimes(2);
    });

    it('shows the error when the summary cannot be loaded', async () => {
        api.getReviewSummary.mockRejectedValue(new ApiError('Could not load the summary', 500));
        renderBookReviews();

        expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the summary');
    });

    it('shows only the error, not the old bars, when reloading the summary fails', async () => {
        const myReview = makeReview(50, {rating: 5, user: {id: CURRENT_USER_ID, username: 'me'}});
        api.getReviewSummary
            .mockResolvedValueOnce(makeSummary([0, 2, 0, 0, 0]))
            .mockRejectedValueOnce(new ApiError('Could not load the summary', 500));
        api.createReview.mockResolvedValue(myReview);
        const {user, pickRating} = renderBookReviews();
        await breakdown();

        pickRating(5);
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.SUBMIT_CREATE}));

        expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the summary');
        expect(
            screen.queryByRole('group', {name: BOOK_REVIEWS_TEXTS.RATING_BREAKDOWN})
        ).not.toBeInTheDocument();
    });
});
