import {useCallback, useEffect, useRef, useState} from 'react';
import {getBookReviews} from '@pages/Book/components/BookReviews/bookReviews.api';
import {
    IReviewChanges,
    IReviewListItem,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {REVIEWS_PAGE_LIMIT} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    appendUniqueById,
    getErrorMessage,
} from '@pages/Book/components/BookReviews/bookReviews.utils';

export const useBookReviews = (apiBookId: string) => {
    const [reviews, setReviews] = useState<IReviewListItem[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const latestRequestRef = useRef(0);

    const loadPage = useCallback(
        async (pageToLoad: number, append: boolean) => {
            const requestId = ++latestRequestRef.current;
            const isLatest = () => requestId === latestRequestRef.current;
            setError(null);
            try {
                const result = await getBookReviews(apiBookId, {
                    page: pageToLoad,
                    limit: REVIEWS_PAGE_LIMIT,
                });
                if (!isLatest()) return;
                setReviews((current) =>
                    append ? appendUniqueById(current, result.items) : result.items
                );
                setTotal(result.total);
            } catch (loadError) {
                if (isLatest()) setError(getErrorMessage(loadError));
            } finally {
                if (isLatest()) {
                    setIsLoading(false);
                    setIsLoadingMore(false);
                }
            }
        },
        [apiBookId]
    );

    useEffect(() => {
        setIsLoading(true);
        setReviews([]);
        setTotal(0);
        loadPage(1, false);
    }, [loadPage]);

    const refresh = useCallback(() => loadPage(1, false), [loadPage]);

    const loadMore = () => {
        if (isLoadingMore) return;
        setIsLoadingMore(true);
        loadPage(Math.floor(reviews.length / REVIEWS_PAGE_LIMIT) + 1, true);
    };

    const patchReview = useCallback((reviewId: number, changes: IReviewChanges) => {
        setReviews((current) =>
            current.map((review) => {
                if (review.id !== reviewId) return review;
                const updates = typeof changes === 'function' ? changes(review) : changes;
                return {...review, ...updates};
            })
        );
    }, []);

    const removeReview = useCallback((reviewId: number) => {
        setReviews((current) => current.filter((review) => review.id !== reviewId));
        setTotal((current) => Math.max(current - 1, 0));
    }, []);

    return {
        reviews,
        isLoading,
        isLoadingMore,
        error,
        hasMore: reviews.length < total,
        loadMore,
        refresh,
        patchReview,
        removeReview,
    };
};
