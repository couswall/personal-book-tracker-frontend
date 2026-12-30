import {useCallback, useEffect, useRef, useState} from 'react';
import {getErrorMessage} from '@helpers/getErrorMessage';
import {
    createReviewComment,
    deleteReviewComment,
    getReviewComments,
    updateReviewComment,
} from '@pages/Book/components/BookReviews/bookReviews.api';
import {IReviewCommentListItem} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {IUseReviewCommentsParams} from '@pages/Book/components/BookReviews/reviewComments.interfaces';
import {COMMENTS_PAGE_LIMIT} from '@pages/Book/components/BookReviews/reviewComments.constants';
import {
    appendUniqueById,
    byOldestFirst,
    getNextPage,
    isCommentNotFoundError,
    isNotFoundError,
} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {useLoadMore} from '@pages/Book/components/BookReviews/useLoadMore';

export const useReviewComments = ({
    reviewId,
    onReviewChange,
    onReviewNotFound,
}: IUseReviewCommentsParams) => {
    const [comments, setComments] = useState<IReviewCommentListItem[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const addedHereIdsRef = useRef(new Set<number>());
    const {isLoadingMore, runLoadMore} = useLoadMore();

    const fetchPage = useCallback(
        async (page: number) => {
            const result = await getReviewComments(reviewId, {page, limit: COMMENTS_PAGE_LIMIT});
            result.items.forEach((comment) => addedHereIdsRef.current.delete(comment.id));
            setComments((current) => appendUniqueById(current, result.items).sort(byOldestFirst));
            setTotal(result.total);
            onReviewChange(reviewId, {commentCount: result.total});
        },
        [reviewId, onReviewChange]
    );

    const handleLoadError = useCallback(
        (loadError: unknown) => {
            if (isNotFoundError(loadError)) onReviewNotFound(reviewId);
            else setError(getErrorMessage(loadError));
        },
        [reviewId, onReviewNotFound]
    );

    useEffect(() => {
        fetchPage(1)
            .catch(handleLoadError)
            .finally(() => setIsLoading(false));
    }, [fetchPage, handleLoadError]);

    const changeCount = (delta: number) => {
        setTotal((current) => Math.max(current + delta, 0));
        onReviewChange(reviewId, (review) => ({
            commentCount: Math.max(review.commentCount + delta, 0),
        }));
    };

    const dropComment = (commentId: number) => {
        addedHereIdsRef.current.delete(commentId);
        setComments((current) => current.filter((comment) => comment.id !== commentId));
        changeCount(-1);
    };

    const handleCommentError = (commentId: number, commentError: unknown): string | null => {
        if (isCommentNotFoundError(commentError)) {
            dropComment(commentId);
            return null;
        }
        if (isNotFoundError(commentError)) {
            onReviewNotFound(reviewId);
            return null;
        }
        return getErrorMessage(commentError);
    };

    const loadMore = () =>
        runLoadMore(async () => {
            setError(null);
            const loadedFromServer = comments.length - addedHereIdsRef.current.size;
            try {
                await fetchPage(getNextPage(loadedFromServer, COMMENTS_PAGE_LIMIT));
            } catch (loadError) {
                handleLoadError(loadError);
            }
        });

    const add = async (content: string): Promise<string | null> => {
        try {
            const comment = await createReviewComment(reviewId, content);
            addedHereIdsRef.current.add(comment.id);
            setComments((current) => appendUniqueById(current, [comment]).sort(byOldestFirst));
            changeCount(1);
            return null;
        } catch (addError) {
            if (!isNotFoundError(addError)) return getErrorMessage(addError);
            onReviewNotFound(reviewId);
            return null;
        }
    };

    const edit = async (commentId: number, content: string): Promise<string | null> => {
        try {
            const updated = await updateReviewComment(reviewId, commentId, content);
            setComments((current) =>
                current.map((comment) => (comment.id === commentId ? updated : comment))
            );
            return null;
        } catch (editError) {
            return handleCommentError(commentId, editError);
        }
    };

    const remove = async (commentId: number): Promise<string | null> => {
        try {
            await deleteReviewComment(reviewId, commentId);
            dropComment(commentId);
            return null;
        } catch (deleteError) {
            return handleCommentError(commentId, deleteError);
        }
    };

    return {
        comments,
        isLoading,
        isLoadingMore,
        error,
        hasMore: comments.length < total,
        loadMore,
        add,
        edit,
        remove,
    };
};
