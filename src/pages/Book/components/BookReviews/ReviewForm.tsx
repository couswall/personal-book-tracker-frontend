import {Controller, useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {
    BaseContainer,
    Button,
    FlexContainer,
    FormContainer,
    RatingInput,
    Text,
} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/reviewForm.styled';
import {
    IReviewFormValues,
    reviewFormSchema,
} from '@pages/Book/components/BookReviews/reviewForm.schema';
import {
    MY_REVIEW_TEXTS,
    REVIEW_LIMITS,
    REVIEW_TEXT_ID,
} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {IReviewFormProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';
import {ReviewTextField} from '@pages/Book/components/BookReviews/ReviewTextField';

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
        <FormContainer
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            $flexDirection="column"
            $gap="1.25rem"
            $backgroundColor="inherit"
        >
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
            <ReviewTextField
                id={REVIEW_TEXT_ID}
                label={MY_REVIEW_TEXTS.REVIEW_LABEL}
                rows={5}
                placeholder={MY_REVIEW_TEXTS.REVIEW_PLACEHOLDER}
                disabled={isSaving}
                errorMessage={errors.review?.message}
                charCountText={MY_REVIEW_TEXTS.CHAR_COUNT(
                    reviewLength,
                    REVIEW_LIMITS.REVIEW_MAX_LENGTH
                )}
                registration={register('review')}
            />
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
                    {initialReview ? MY_REVIEW_TEXTS.SUBMIT_EDIT : MY_REVIEW_TEXTS.SUBMIT_CREATE}
                </Button>
                {onCancel && (
                    <Button type="button" variant="ghost" onClick={onCancel} disabled={isSaving}>
                        {MY_REVIEW_TEXTS.CANCEL}
                    </Button>
                )}
            </FlexContainer>
        </FormContainer>
    );
};
