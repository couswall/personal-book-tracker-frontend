import * as yup from 'yup';
import {
    REVIEW_FORM_ERRORS,
    REVIEW_LIMITS,
} from '@pages/Book/components/BookReviews/bookReviews.constants';

export const reviewFormSchema = yup.object({
    rating: yup
        .number()
        .typeError(REVIEW_FORM_ERRORS.RATING_REQUIRED)
        .required(REVIEW_FORM_ERRORS.RATING_REQUIRED)
        .min(REVIEW_LIMITS.MIN_RATING, REVIEW_FORM_ERRORS.RATING_STEP)
        .max(REVIEW_LIMITS.MAX_RATING, REVIEW_FORM_ERRORS.RATING_STEP)
        .test('half-step', REVIEW_FORM_ERRORS.RATING_STEP, (value) => Number.isInteger(value * 2)),
    review: yup
        .string()
        .default('')
        .max(REVIEW_LIMITS.REVIEW_MAX_LENGTH, REVIEW_FORM_ERRORS.REVIEW_MAX_LENGTH),
});

export type IReviewFormValues = yup.InferType<typeof reviewFormSchema>;
