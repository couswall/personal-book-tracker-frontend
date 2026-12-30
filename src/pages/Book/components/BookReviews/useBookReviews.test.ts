import {beforeEach, describe, expect, it, vi} from 'vitest';
import {act, renderHook, waitFor} from '@testing-library/react';
import * as reviewsApi from '@pages/Book/components/BookReviews/bookReviews.api';
import {useBookReviews} from '@pages/Book/components/BookReviews/useBookReviews';
import {REVIEWS_PAGE_LIMIT} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    IPage,
    IReviewListFilters,
    IReviewListItem,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {
    API_BOOK_ID,
    makePage,
    makeReviews,
} from '@pages/Book/components/BookReviews/bookReviews.testUtils';

vi.mock('@pages/Book/components/BookReviews/bookReviews.api');

const api = vi.mocked(reviewsApi);

const renderReviewsHook = (filters: IReviewListFilters) =>
    renderHook((props: IReviewListFilters) => useBookReviews(API_BOOK_ID, props), {
        initialProps: filters,
    });

const reviewIds = (reviews: IReviewListItem[]) => reviews.map((review) => review.id);

describe('useBookReviews', () => {
    beforeEach(() => vi.resetAllMocks());

    it('sends the rating filter and the sort to the API', async () => {
        api.getBookReviews.mockResolvedValue(makePage(makeReviews(1, 2)));
        const {result} = renderReviewsHook({rating: 4, sort: 'most_liked'});

        await waitFor(() => expect(result.current.isInitialLoad).toBe(false));
        expect(api.getBookReviews).toHaveBeenCalledWith(API_BOOK_ID, {
            page: 1,
            limit: REVIEWS_PAGE_LIMIT,
            rating: 4,
            sort: 'most_liked',
        });
    });

    it('asks for the page after the last one fetched, even when duplicates were dropped', async () => {
        api.getBookReviews
            .mockResolvedValueOnce(makePage(makeReviews(1, 10), 25))
            .mockResolvedValueOnce(makePage(makeReviews(10, 19), 25, 2))
            .mockResolvedValueOnce(makePage(makeReviews(20, 25), 25, 3));
        const {result} = renderReviewsHook({sort: 'most_liked'});
        await waitFor(() => expect(result.current.reviews).toHaveLength(10));

        await act(() => result.current.loadMore());
        expect(result.current.reviews).toHaveLength(19);
        expect(result.current.hasMore).toBe(true);

        await act(() => result.current.loadMore());
        expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
            page: 3,
            limit: REVIEWS_PAGE_LIMIT,
            sort: 'most_liked',
        });
        expect(reviewIds(result.current.reviews)).toEqual(makeReviews(1, 25).map(({id}) => id));
        expect(result.current.hasMore).toBe(false);
    });

    it('goes back to page 1 with a fresh list when the filter or the sort changes', async () => {
        api.getBookReviews
            .mockResolvedValueOnce(makePage(makeReviews(1, 10), 15))
            .mockResolvedValueOnce(makePage(makeReviews(11, 15), 15, 2))
            .mockResolvedValueOnce(makePage(makeReviews(30, 31), 2))
            .mockResolvedValueOnce(makePage(makeReviews(31, 32), 2));
        const {result, rerender} = renderReviewsHook({sort: 'newest'});
        await waitFor(() => expect(result.current.reviews).toHaveLength(10));
        await act(() => result.current.loadMore());
        expect(result.current.reviews).toHaveLength(15);

        rerender({rating: 4, sort: 'newest'});
        await waitFor(() => expect(reviewIds(result.current.reviews)).toEqual([30, 31]));
        expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
            page: 1,
            limit: REVIEWS_PAGE_LIMIT,
            rating: 4,
            sort: 'newest',
        });
        expect(result.current.hasMore).toBe(false);

        rerender({rating: 4, sort: 'oldest'});
        await waitFor(() =>
            expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
                page: 1,
                limit: REVIEWS_PAGE_LIMIT,
                rating: 4,
                sort: 'oldest',
            })
        );
    });

    it('ignores the answer for a filter that is no longer selected', async () => {
        let resolveOldFilter: (page: IPage<IReviewListItem>) => void = () => {};
        api.getBookReviews
            .mockReturnValueOnce(new Promise((resolve) => (resolveOldFilter = resolve)))
            .mockResolvedValueOnce(makePage(makeReviews(5, 6), 2));
        const {result, rerender} = renderReviewsHook({rating: 5, sort: 'newest'});

        rerender({rating: 1, sort: 'newest'});
        await waitFor(() => expect(reviewIds(result.current.reviews)).toEqual([5, 6]));

        await act(async () => resolveOldFilter(makePage(makeReviews(1, 3), 3)));
        expect(reviewIds(result.current.reviews)).toEqual([5, 6]);
    });
});
