import {useRef, useState} from 'react';
import {isApiErrorWithStatus} from '@api/apiError';
import {likeReview, unlikeReview} from '@pages/Book/components/BookReviews/bookReviews.api';
import {IUseReviewLikeParams} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';
import {getErrorMessage} from '@pages/Book/components/BookReviews/bookReviews.utils';

export const useReviewLike = ({review, onReviewChange, onReviewNotFound}: IUseReviewLikeParams) => {
    const inFlightRef = useRef(false);
    const [isLiking, setIsLiking] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const toggleLike = async () => {
        if (inFlightRef.current) return;
        inFlightRef.current = true;
        setIsLiking(true);
        setError(null);

        const previous = {likeCount: review.likeCount, likedByMe: review.likedByMe};
        const willLike = !review.likedByMe;
        onReviewChange(review.id, {
            likedByMe: willLike,
            likeCount: Math.max(review.likeCount + (willLike ? 1 : -1), 0),
        });

        try {
            const like = willLike ? await likeReview(review.id) : await unlikeReview(review.id);
            onReviewChange(review.id, like);
        } catch (likeError) {
            if (isApiErrorWithStatus(likeError, 404)) {
                onReviewNotFound(review.id);
            } else {
                onReviewChange(review.id, previous);
                setError(getErrorMessage(likeError));
            }
        } finally {
            inFlightRef.current = false;
            setIsLiking(false);
        }
    };

    return {isLiking, error, toggleLike};
};
