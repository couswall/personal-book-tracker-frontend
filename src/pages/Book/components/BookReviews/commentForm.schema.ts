import * as yup from 'yup';
import {
    COMMENT_FORM_ERRORS,
    COMMENT_LIMITS,
} from '@pages/Book/components/BookReviews/reviewComments.constants';

export const commentFormSchema = yup.object({
    content: yup
        .string()
        .required(COMMENT_FORM_ERRORS.REQUIRED)
        .test('not-blank', COMMENT_FORM_ERRORS.BLANK, (value) => value.trim().length > 0)
        .test(
            'max-trimmed-length',
            COMMENT_FORM_ERRORS.MAX_LENGTH,
            (value) => value.trim().length <= COMMENT_LIMITS.CONTENT_MAX_LENGTH
        ),
});

export type ICommentFormValues = yup.InferType<typeof commentFormSchema>;
