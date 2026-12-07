import {useEffect, useState} from 'react';
import {ApiError, isApiErrorWithStatus} from '@api/apiError';
import {API_ERROR_MSGS} from '@constants/errorMessages';
import {
    createReview,
    deleteReview,
    getMyReview,
    updateReview,
} from '@pages/Book/components/BookReviews/bookReviews.api';
import {IReviewListItem} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {IUseMyReviewParams} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';
import {IReviewFormValues} from '@pages/Book/components/BookReviews/reviewForm.schema';
import {MY_REVIEW_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {getErrorMessage, toReviewText} from '@pages/Book/components/BookReviews/bookReviews.utils';

const isAlreadyReviewedError = (error: unknown) =>
    error instanceof ApiError &&
    error.status === 400 &&
    error.message === API_ERROR_MSGS.ALREADY_REVIEWED;

export const useMyReview = ({apiBookId, onReviewChanged}: IUseMyReviewParams) => {
    const [review, setReview] = useState<IReviewListItem | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [info, setInfo] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        setIsLoading(true);
        setIsEditing(false);
        setError(null);
        setInfo(null);
        getMyReview(apiBookId)
            .then((myReview) => {
                if (active) setReview(myReview);
            })
            .catch((loadError: unknown) => {
                if (active) setError(getErrorMessage(loadError));
            })
            .finally(() => {
                if (active) setIsLoading(false);
            });
        return () => {
            active = false;
        };
    }, [apiBookId]);

    const clearReview = () => {
        setReview(null);
        setIsEditing(false);
        onReviewChanged();
    };

    const switchToExistingReview = async () => {
        try {
            setReview(await getMyReview(apiBookId));
            setIsEditing(true);
            setInfo(MY_REVIEW_TEXTS.ALREADY_REVIEWED_INFO);
        } catch (loadError) {
            setError(getErrorMessage(loadError));
        }
    };

    const save = async ({rating, review: text}: IReviewFormValues) => {
        setIsSaving(true);
        setError(null);
        setInfo(null);
        const reviewText = toReviewText(text);
        try {
            const saved = review
                ? await updateReview(review.id, {rating: Number(rating), review: reviewText})
                : await createReview({apiBookId, rating: Number(rating), review: reviewText});
            setReview(saved);
            setIsEditing(false);
            onReviewChanged();
        } catch (saveError) {
            if (!review && isAlreadyReviewedError(saveError)) {
                await switchToExistingReview();
            } else if (review && isApiErrorWithStatus(saveError, 404)) {
                clearReview();
            } else {
                setError(getErrorMessage(saveError));
            }
        } finally {
            setIsSaving(false);
        }
    };

    const remove = async () => {
        if (!review) return;
        setIsDeleting(true);
        setError(null);
        try {
            await deleteReview(review.id);
            clearReview();
        } catch (deleteError) {
            if (isApiErrorWithStatus(deleteError, 404)) clearReview();
            else setError(getErrorMessage(deleteError));
        } finally {
            setIsDeleting(false);
        }
    };

    const startEditing = () => {
        setError(null);
        setInfo(null);
        setIsEditing(true);
    };

    const cancelEditing = () => {
        setError(null);
        setInfo(null);
        setIsEditing(false);
    };

    return {
        review,
        isLoading,
        isEditing,
        isSaving,
        isDeleting,
        error,
        info,
        save,
        remove,
        startEditing,
        cancelEditing,
    };
};
