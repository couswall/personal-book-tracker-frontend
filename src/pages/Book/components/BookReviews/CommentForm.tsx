import {useState} from 'react';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {Button, FlexContainer, FormContainer, Text} from '@components/index';
import {ReviewTextField} from '@pages/Book/components/BookReviews/ReviewTextField';
import {
    commentFormSchema,
    ICommentFormValues,
} from '@pages/Book/components/BookReviews/commentForm.schema';
import {
    COMMENT_LIMITS,
    COMMENT_TEXTS,
} from '@pages/Book/components/BookReviews/reviewComments.constants';
import {ICommentFormProps} from '@pages/Book/components/BookReviews/reviewComments.interfaces';

export const CommentForm = ({
    inputId,
    label,
    submitLabel,
    savingLabel,
    initialContent = '',
    resetOnSuccess = false,
    onSubmit,
    onCancel,
}: ICommentFormProps) => {
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: {errors},
    } = useForm<ICommentFormValues>({
        resolver: yupResolver(commentFormSchema),
        defaultValues: {content: initialContent},
    });
    const contentLength = watch('content').length;

    const submit = async ({content}: ICommentFormValues) => {
        setIsSaving(true);
        setError(null);
        const submitError = await onSubmit(content.trim());
        setIsSaving(false);
        if (submitError) setError(submitError);
        else if (resetOnSuccess) reset({content: ''});
    };

    return (
        <FormContainer
            onSubmit={handleSubmit(submit)}
            noValidate
            $flexDirection="column"
            $gap="0.75rem"
            $backgroundColor="inherit"
        >
            <ReviewTextField
                id={inputId}
                label={label}
                rows={3}
                placeholder={COMMENT_TEXTS.PLACEHOLDER}
                disabled={isSaving}
                errorMessage={errors.content?.message}
                charCountText={COMMENT_TEXTS.CHAR_COUNT(
                    contentLength,
                    COMMENT_LIMITS.CONTENT_MAX_LENGTH
                )}
                registration={register('content')}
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
                    size="sm"
                    loading={isSaving}
                    loadingText={savingLabel}
                >
                    {submitLabel}
                </Button>
                {onCancel && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={onCancel}
                        disabled={isSaving}
                    >
                        {COMMENT_TEXTS.CANCEL}
                    </Button>
                )}
            </FlexContainer>
        </FormContainer>
    );
};
