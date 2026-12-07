import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {BaseContainer, Button, FlexContainer, RatingInput, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/reviewForm.styled';
import {
    IReviewFormValues,
    reviewFormSchema,
} from '@pages/Book/components/BookReviews/reviewForm.schema';
import {
    MY_REVIEW_TEXTS,
    REVIEW_LIMITS,
} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {IReviewFormProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

const REVIEW_TEXT_ID = 'my-review-text';

export const ReviewForm = ({
    initialReview,
    isSaving,
    error,
    info,
    onSubmit,
    onCancel,
}: IReviewFormProps) => {
    const {
        control,
        register,
        handleSubmit,
        watch,
        formState: {errors},
    } = useForm<IReviewFormValues>({
        resolver: yupResolver(reviewFormSchema),
        defaultValues: {rating: initialReview?.rating, review: initialReview?.review ?? ''},
    });
    const reviewLength = watch('review').length;

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FlexContainer $flexDirection="column" $gap="1.25rem" $backgroundColor="inherit">
                {info && (
                    <Text variant="primary" size="sm" role="status">
                        {info}
                    </Text>
                )}
                <BaseContainer $backgroundColor="inherit">
                    <S.FieldLabel as="span">{MY_REVIEW_TEXTS.RATING_LABEL}</S.FieldLabel>
                    <Controller
                        name="rating"
                        control={control}
                        render={({field}) => (
                            <RatingInput
                                value={field.value ?? null}
                                onChange={field.onChange}
                                ariaLabel={MY_REVIEW_TEXTS.RATING_LABEL}
                                disabled={isSaving}
                            />
                        )}
                    />
                    {errors.rating && (
                        <Text variant="error" size="sm" $margin="0.5rem 0 0">
                            {errors.rating.message}
                        </Text>
                    )}
                </BaseContainer>
                <BaseContainer $backgroundColor="inherit">
                    <S.FieldLabel htmlFor={REVIEW_TEXT_ID}>
                        {MY_REVIEW_TEXTS.REVIEW_LABEL}
                    </S.FieldLabel>
                    <S.ReviewTextArea
                        id={REVIEW_TEXT_ID}
                        rows={5}
                        placeholder={MY_REVIEW_TEXTS.REVIEW_PLACEHOLDER}
                        disabled={isSaving}
                        $hasError={!!errors.review}
                        {...register('review')}
                    />
                    <FlexContainer
                        $justifyContent="space-between"
                        $gap="1rem"
                        $backgroundColor="inherit"
                    >
                        <Text variant="error" size="sm">
                            {errors.review?.message}
                        </Text>
                        <Text variant="muted" size="xs">
                            {MY_REVIEW_TEXTS.CHAR_COUNT(
                                reviewLength,
                                REVIEW_LIMITS.REVIEW_MAX_LENGTH
                            )}
                        </Text>
                    </FlexContainer>
                </BaseContainer>
                {error && (
                    <Text variant="error" size="sm" role="alert">
                        {error}
                    </Text>
                )}
                <FlexContainer $gap="0.75rem" $backgroundColor="inherit">
                    <Button
                        type="submit"
                        variant="primary"
                        loading={isSaving}
                        loadingText={MY_REVIEW_TEXTS.SAVING}
                    >
                        {initialReview
                            ? MY_REVIEW_TEXTS.SUBMIT_EDIT
                            : MY_REVIEW_TEXTS.SUBMIT_CREATE}
                    </Button>
                    {onCancel && (
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onCancel}
                            disabled={isSaving}
                        >
                            {MY_REVIEW_TEXTS.CANCEL}
                        </Button>
                    )}
                </FlexContainer>
            </FlexContainer>
        </form>
    );
};
