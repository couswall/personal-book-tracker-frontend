import {useCallback, useEffect, useRef, useState} from 'react';
import {getBookReviews} from '@pages/Book/components/BookReviews/bookReviews.api';
import {
    IReviewChanges,
    IReviewListFilters,
    IReviewListItem,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {REVIEWS_PAGE_LIMIT} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    appendUniqueById,
    getErrorMessage,
    getNextPage,
} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {useLoadMore} from '@pages/Book/components/BookReviews/useLoadMore';

interface IReviewList {
    items: IReviewListItem[];
    total: number;
    serverOffset: number;
}

const EMPTY_REVIEW_LIST: IReviewList = {items: [], total: 0, serverOffset: 0};

export const useBookReviews = (apiBookId: string, {rating, sort}: IReviewListFilters) => {
    const [list, setList] = useState<IReviewList>(EMPTY_REVIEW_LIST);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const listVersionRef = useRef(0);
    const {isLoadingMore, runLoadMore} = useLoadMore();

    const loadPage = useCallback(
        async (pageToLoad: number, append: boolean) => {
            if (!append) listVersionRef.current += 1;
            const listVersion = listVersionRef.current;
            const isCurrent = () => listVersion === listVersionRef.current;
            setError(null);
            try {
                const result = await getBookReviews(apiBookId, {
                    page: pageToLoad,
                    limit: REVIEWS_PAGE_LIMIT,
                    rating,
                    sort,
                });
                if (!isCurrent()) return;
                setList((current) => ({
                    items: append ? appendUniqueById(current.items, result.items) : result.items,
                    total: result.total,
                    serverOffset: pageToLoad * REVIEWS_PAGE_LIMIT,
                }));
            } catch (loadError) {
                if (isCurrent()) setError(getErrorMessage(loadError));
            } finally {
                if (isCurrent() && !append) setIsLoading(false);
            }
        },
        [apiBookId, rating, sort]
    );

    useEffect(() => {
        setIsLoading(true);
        setList(EMPTY_REVIEW_LIST);
        loadPage(1, false);
    }, [loadPage]);

    const refresh = useCallback(() => loadPage(1, false), [loadPage]);

    const loadMore = () =>
        runLoadMore(() => loadPage(getNextPage(list.serverOffset, REVIEWS_PAGE_LIMIT), true));

    const patchReview = useCallback((reviewId: number, changes: IReviewChanges) => {
        setList((current) => ({
            ...current,
            items: current.items.map((review) => {
                if (review.id !== reviewId) return review;
                const updates = typeof changes === 'function' ? changes(review) : changes;
                return {...review, ...updates};
            }),
        }));
    }, []);

    // A deleted review shifts the rest back by one, so the next page must start one earlier.
    const removeReview = useCallback((reviewId: number) => {
        setList((current) => ({
            items: current.items.filter((review) => review.id !== reviewId),
            total: Math.max(current.total - 1, 0),
            serverOffset: Math.max(current.serverOffset - 1, 0),
        }));
    }, []);

    return {
        reviews: list.items,
        isLoading,
        isLoadingMore,
        error,
        hasMore: list.serverOffset < list.total,
        loadMore,
        refresh,
        patchReview,
        removeReview,
    };
};
