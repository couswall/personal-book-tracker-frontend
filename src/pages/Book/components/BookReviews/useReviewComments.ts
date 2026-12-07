import {useCallback, useEffect, useState} from 'react';
import {isApiErrorWithStatus} from '@api/apiError';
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
    getErrorMessage,
    isCommentNotFoundError,
} from '@pages/Book/components/BookReviews/bookReviews.utils';

export const useReviewComments = ({
    reviewId,
    onReviewChange,
    onReviewNotFound,
}: IUseReviewCommentsParams) => {
    const [comments, setComments] = useState<IReviewCommentListItem[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchPage = useCallback(
        async (page: number) => {
            const result = await getReviewComments(reviewId, {page, limit: COMMENTS_PAGE_LIMIT});
            setComments((current) => appendUniqueById(current, result.items).sort(byOldestFirst));
            setTotal(result.total);
            onReviewChange(reviewId, {commentCount: result.total});
        },
        [reviewId, onReviewChange]
    );

    const handleLoadError = useCallback(
        (loadError: unknown) => {
            if (isApiErrorWithStatus(loadError, 404)) onReviewNotFound(reviewId);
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
        setComments((current) => current.filter((comment) => comment.id !== commentId));
        changeCount(-1);
    };

    const handleCommentError = (commentId: number, commentError: unknown): string | null => {
        if (isCommentNotFoundError(commentError)) {
            dropComment(commentId);
            return null;
        }
        if (isApiErrorWithStatus(commentError, 404)) {
            onReviewNotFound(reviewId);
            return null;
        }
        return getErrorMessage(commentError);
    };

    const loadMore = async () => {
        if (isLoadingMore) return;
        setIsLoadingMore(true);
        setError(null);
        try {
            await fetchPage(Math.floor(comments.length / COMMENTS_PAGE_LIMIT) + 1);
        } catch (loadError) {
            handleLoadError(loadError);
        } finally {
            setIsLoadingMore(false);
        }
    };

    const add = async (content: string): Promise<string | null> => {
        try {
            const comment = await createReviewComment(reviewId, content);
            setComments((current) => appendUniqueById(current, [comment]).sort(byOldestFirst));
            changeCount(1);
            return null;
        } catch (addError) {
            if (!isApiErrorWithStatus(addError, 404)) return getErrorMessage(addError);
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
