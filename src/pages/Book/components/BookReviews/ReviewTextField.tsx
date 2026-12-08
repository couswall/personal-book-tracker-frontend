import {BaseContainer, FlexContainer, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/reviewForm.styled';
import {IReviewTextFieldProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const ReviewTextField = ({
    id,
    label,
    rows,
    placeholder,
    disabled,
    errorMessage,
    charCountText,
    registration,
}: IReviewTextFieldProps) => (
    <BaseContainer $backgroundColor="inherit">
        <S.FieldLabel htmlFor={id}>{label}</S.FieldLabel>
        <S.ReviewTextArea
            id={id}
            rows={rows}
            placeholder={placeholder}
            disabled={disabled}
            $hasError={!!errorMessage}
            {...registration}
        />
        <FlexContainer $justifyContent="space-between" $gap="1rem" $backgroundColor="inherit">
            <Text variant="error" size="sm">
                {errorMessage}
            </Text>
            <Text variant="muted" size="xs">
                {charCountText}
            </Text>
        </FlexContainer>
    </BaseContainer>
);
