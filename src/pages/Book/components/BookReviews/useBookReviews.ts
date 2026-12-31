import {useCallback, useEffect, useState} from 'react';
import {getErrorMessage} from '@helpers/getErrorMessage';
import {getBookReviews} from '@pages/Book/components/BookReviews/bookReviews.api';
import {
    IReviewChanges,
    IReviewListFilters,
    IReviewListItem,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {REVIEWS_PAGE_LIMIT} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {appendUniqueById, getNextPage} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {useLoadMore} from '@pages/Book/components/BookReviews/useLoadMore';
import {useLatestRequest} from '@pages/Book/components/BookReviews/useLatestRequest';

interface IReviewList {
    items: IReviewListItem[];
    total: number;
    serverOffset: number;
}

const EMPTY_REVIEWS: IReviewListItem[] = [];

const EMPTY_REVIEW_LIST: IReviewList = {items: EMPTY_REVIEWS, total: 0, serverOffset: 0};

// The page's parent remounts it per book, so `apiBookId` never changes during the hook's life.
export const useBookReviews = (apiBookId: string, {rating, sort}: IReviewListFilters) => {
    // null until the first page arrives: "not loaded yet" is not the same as "no reviews".
    const [list, setList] = useState<IReviewList | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const {begin, join} = useLatestRequest();
    const {isLoadingMore, runLoadMore} = useLoadMore();

    const fetchPage = useCallback(
        (page: number) =>
            getBookReviews(apiBookId, {page, limit: REVIEWS_PAGE_LIMIT, rating, sort}),
        [apiBookId, rating, sort]
    );

    // Replaces the list with page 1. Any answer still in flight, "load more" included, is dropped.
    const reload = useCallback(async () => {
        const isCurrent = begin();
        setError(null);
        try {
            const result = await fetchPage(1);
            if (!isCurrent()) return;
            setList({items: result.items, total: result.total, serverOffset: REVIEWS_PAGE_LIMIT});
        } catch (loadError) {
            if (!isCurrent()) return;
            setError(getErrorMessage(loadError));
            setList(EMPTY_REVIEW_LIST);
        } finally {
            if (isCurrent()) setIsLoading(false);
        }
    }, [begin, fetchPage]);

    // A rating or sort change keeps the old list on screen until the new page arrives.
    useEffect(() => {
        setIsLoading(true);
        reload();
    }, [reload]);

    const loadMore = () =>
        runLoadMore(async () => {
            if (!list) return;
            const isCurrent = join();
            const page = getNextPage(list.serverOffset, REVIEWS_PAGE_LIMIT);
            setError(null);
            try {
                const result = await fetchPage(page);
                if (!isCurrent()) return;
                setList(
                    (current) =>
                        current && {
                            items: appendUniqueById(current.items, result.items),
                            total: result.total,
                            serverOffset: page * REVIEWS_PAGE_LIMIT,
                        }
                );
            } catch (loadError) {
                if (isCurrent()) setError(getErrorMessage(loadError));
            }
        });

    const patchReview = useCallback((reviewId: number, changes: IReviewChanges) => {
        setList(
            (current) =>
                current && {
                    ...current,
                    items: current.items.map((review) => {
                        if (review.id !== reviewId) return review;
                        const updates = typeof changes === 'function' ? changes(review) : changes;
                        return {...review, ...updates};
                    }),
                }
        );
    }, []);

    // A deleted review shifts the rest back by one, so the next page must start one earlier.
    const removeReview = useCallback((reviewId: number) => {
        setList(
            (current) =>
                current && {
                    items: current.items.filter((review) => review.id !== reviewId),
                    total: Math.max(current.total - 1, 0),
                    serverOffset: Math.max(current.serverOffset - 1, 0),
                }
        );
    }, []);

    return {
        reviews: list?.items ?? EMPTY_REVIEWS,
        isInitialLoad: list === null,
        isRefreshing: isLoading && list !== null,
        isLoadingMore,
        error,
        hasMore: list !== null && list.serverOffset < list.total,
        loadMore,
        refresh: reload,
        patchReview,
        removeReview,
    };
};
