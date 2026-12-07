import {useCallback, useEffect, useRef, useState} from 'react';
import {getBookReviews} from '@pages/Book/components/BookReviews/bookReviews.api';
import {IReviewListItem} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {REVIEWS_PAGE_LIMIT} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {getErrorMessage} from '@pages/Book/components/BookReviews/bookReviews.utils';

const appendUnique = (current: IReviewListItem[], incoming: IReviewListItem[]) => {
    const knownIds = new Set(current.map((review) => review.id));
    return [...current, ...incoming.filter((review) => !knownIds.has(review.id))];
};

export const useBookReviews = (apiBookId: string) => {
    const [reviews, setReviews] = useState<IReviewListItem[]>([]);
    const [page, setPage] = useState(0);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const latestRequestRef = useRef(0);

    const loadPage = useCallback(
        async (pageToLoad: number) => {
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
                    pageToLoad === 1 ? result.items : appendUnique(current, result.items)
                );
                setPage(pageToLoad);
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
        setPage(0);
        setTotal(0);
        loadPage(1);
    }, [loadPage]);

    const refresh = useCallback(() => loadPage(1), [loadPage]);

    const loadMore = () => {
        if (isLoadingMore) return;
        setIsLoadingMore(true);
        loadPage(page + 1);
    };

    const patchReview = useCallback((reviewId: number, changes: Partial<IReviewListItem>) => {
        setReviews((current) =>
            current.map((review) => (review.id === reviewId ? {...review, ...changes} : review))
        );
    }, []);

    const removeReview = useCallback((reviewId: number) => {
        setReviews((current) => current.filter((review) => review.id !== reviewId));
    }, []);

    return {
        reviews,
        isLoading,
        isLoadingMore,
        error,
        hasMore: page > 0 && page < Math.ceil(total / REVIEWS_PAGE_LIMIT),
        loadMore,
        refresh,
        patchReview,
        removeReview,
    };
};
