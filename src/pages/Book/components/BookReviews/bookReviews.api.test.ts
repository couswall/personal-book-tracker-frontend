import {beforeEach, describe, expect, it, vi} from 'vitest';
import {createPrivateClient} from '@api/httpClient';
import {IHttpClient} from '@api/api.interfaces';
import {
    createReview,
    createReviewComment,
    deleteReview,
    deleteReviewComment,
    getBookReviews,
    getMyReview,
    getReviewComments,
    getReviewSummary,
    likeReview,
    unlikeReview,
    updateReview,
    updateReviewComment,
} from '@pages/Book/components/BookReviews/bookReviews.api';

vi.mock('@api/httpClient', () => ({
    createPrivateClient: vi.fn(),
}));

const mockedCreatePrivateClient = vi.mocked(createPrivateClient);

const buildClientMock = (overrides: Partial<IHttpClient>): IHttpClient => ({
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
    ...overrides,
});

const ok = <T>(data: T) => ({success: true, message: '', data});

const reviewItem = {
    id: 12,
    rating: 4.5,
    review: 'Great book',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    user: {id: 1, username: 'ana'},
    likeCount: 0,
    commentCount: 0,
    likedByMe: false,
};

const commentItem = {
    id: 7,
    content: 'I agree',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    user: {id: 2, username: 'ben'},
};

describe('bookReviews.api', () => {
    beforeEach(() => mockedCreatePrivateClient.mockReset());

    it('createReview posts the body and returns the review', async () => {
        const post = vi.fn().mockResolvedValue(ok({review: reviewItem}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({post}));
        const body = {apiBookId: 'OXf3o_EBrxYC', rating: 4.5, review: 'Great book'};

        await expect(createReview(body)).resolves.toEqual(reviewItem);
        expect(post).toHaveBeenCalledWith('review', body);
    });

    it('getBookReviews sends page and limit and returns the page', async () => {
        const page = {page: 2, limit: 5, total: 6, items: [reviewItem]};
        const get = vi.fn().mockResolvedValue(ok({reviews: page}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({get}));

        await expect(
            getBookReviews('OXf3o_EBrxYC', {page: 2, limit: 5, sort: 'newest'})
        ).resolves.toEqual(page);
        expect(get).toHaveBeenCalledWith('review/book/OXf3o_EBrxYC', {
            params: {page: 2, limit: 5, sort: 'newest'},
        });
    });

    it('getBookReviews sends the rating filter and the sort with the page', async () => {
        const get = vi
            .fn()
            .mockResolvedValue(ok({reviews: {page: 1, limit: 10, total: 0, items: []}}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({get}));

        await getBookReviews('OXf3o_EBrxYC', {page: 1, limit: 10, rating: 4, sort: 'most_liked'});
        expect(get).toHaveBeenCalledWith('review/book/OXf3o_EBrxYC', {
            params: {page: 1, limit: 10, rating: 4, sort: 'most_liked'},
        });
    });

    it('getReviewSummary returns the summary of the book', async () => {
        const summary = {
            total: 3,
            averageRating: 3.7,
            breakdown: [
                {stars: 5, count: 1},
                {stars: 4, count: 1},
                {stars: 3, count: 0},
                {stars: 2, count: 0},
                {stars: 1, count: 1},
            ],
        };
        const get = vi.fn().mockResolvedValue(ok({summary}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({get}));

        await expect(getReviewSummary('OXf3o_EBrxYC')).resolves.toEqual(summary);
        expect(get).toHaveBeenCalledWith('review/book/OXf3o_EBrxYC/summary');
    });

    it('getMyReview returns null when the user has no review', async () => {
        const get = vi.fn().mockResolvedValue(ok({review: null}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({get}));

        await expect(getMyReview('OXf3o_EBrxYC')).resolves.toBeNull();
        expect(get).toHaveBeenCalledWith('review/book/OXf3o_EBrxYC/mine');
    });

    it('updateReview patches the review', async () => {
        const patch = vi.fn().mockResolvedValue(ok({review: reviewItem}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({patch}));

        await expect(updateReview(12, {review: null})).resolves.toEqual(reviewItem);
        expect(patch).toHaveBeenCalledWith('review/12', {review: null});
    });

    it('deleteReview deletes the review and returns the deleted row', async () => {
        const row = {
            id: 12,
            bookId: 3,
            userId: 1,
            rating: 4.5,
            review: null,
            createdAt: '',
            updatedAt: '',
        };
        const del = vi.fn().mockResolvedValue(ok({review: row}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({delete: del}));

        await expect(deleteReview(12)).resolves.toEqual(row);
        expect(del).toHaveBeenCalledWith('review/12');
    });

    it('likeReview and unlikeReview return the like status', async () => {
        const post = vi.fn().mockResolvedValue(ok({like: {likeCount: 1, likedByMe: true}}));
        const del = vi.fn().mockResolvedValue(ok({like: {likeCount: 0, likedByMe: false}}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({post, delete: del}));

        await expect(likeReview(12)).resolves.toEqual({likeCount: 1, likedByMe: true});
        await expect(unlikeReview(12)).resolves.toEqual({likeCount: 0, likedByMe: false});
        expect(post).toHaveBeenCalledWith('review/12/like');
        expect(del).toHaveBeenCalledWith('review/12/like');
    });

    it('getReviewComments sends page and limit and returns the page', async () => {
        const page = {page: 1, limit: 10, total: 1, items: [commentItem]};
        const get = vi.fn().mockResolvedValue(ok({comments: page}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({get}));

        await expect(getReviewComments(12, {page: 1, limit: 10})).resolves.toEqual(page);
        expect(get).toHaveBeenCalledWith('review/12/comments', {params: {page: 1, limit: 10}});
    });

    it('create, update and delete a comment use the right urls', async () => {
        const post = vi.fn().mockResolvedValue(ok({comment: commentItem}));
        const patch = vi.fn().mockResolvedValue(ok({comment: commentItem}));
        const del = vi.fn().mockResolvedValue(ok({comment: {id: 7}}));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({post, patch, delete: del}));

        await expect(createReviewComment(12, 'I agree')).resolves.toEqual(commentItem);
        await expect(updateReviewComment(12, 7, 'I agree')).resolves.toEqual(commentItem);
        await expect(deleteReviewComment(12, 7)).resolves.toEqual({id: 7});
        expect(post).toHaveBeenCalledWith('review/12/comments', {content: 'I agree'});
        expect(patch).toHaveBeenCalledWith('review/12/comments/7', {content: 'I agree'});
        expect(del).toHaveBeenCalledWith('review/12/comments/7');
    });

    it('rejects when the request fails', async () => {
        const get = vi.fn().mockRejectedValue(new Error('Review not found'));
        mockedCreatePrivateClient.mockReturnValue(buildClientMock({get}));

        await expect(getReviewComments(99, {page: 1, limit: 10})).rejects.toThrow(
            'Review not found'
        );
    });
});
