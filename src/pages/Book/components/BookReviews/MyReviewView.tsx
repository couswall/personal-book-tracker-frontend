import {useState} from 'react';
import {BaseContainer, Button, FlexContainer, RatingStars, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {
    BOOK_REVIEWS_TEXTS,
    MY_REVIEW_TEXTS,
} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    formatReviewDate,
    getInitials,
    isEdited,
} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {IMyReviewViewProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const MyReviewView = ({review, isDeleting, error, onEdit, onDelete}: IMyReviewViewProps) => {
    const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
    const edited = isEdited(review.createdAt, review.updatedAt);
    const dateText = edited
        ? MY_REVIEW_TEXTS.EDITED_ON(formatReviewDate(review.updatedAt))
        : MY_REVIEW_TEXTS.WRITTEN_ON(formatReviewDate(review.createdAt));

    return (
        <>
            <S.YourReviewBadge>{BOOK_REVIEWS_TEXTS.YOUR_REVIEW_BADGE}</S.YourReviewBadge>
            <FlexContainer
                $alignItems="center"
                $gap="1rem"
                $marginBottom="1.5rem"
                $backgroundColor="inherit"
            >
                <S.AvatarInitials aria-hidden="true">
                    {getInitials(review.user.username)}
                </S.AvatarInitials>
                <BaseContainer $backgroundColor="inherit">
                    <S.ReviewTitleText>{MY_REVIEW_TEXTS.RATED(review.rating)}</S.ReviewTitleText>
                    <RatingStars rating={review.rating} $marginTop="0.25rem" />
                    <S.ReviewDateText>{dateText}</S.ReviewDateText>
                </BaseContainer>
            </FlexContainer>
            {review.review && (
                <Text $fontStyle="italic" $opacity="0.8" $lineHeight="1.625" $whiteSpace="pre-line">
                    {review.review}
                </Text>
            )}
            {error && (
                <Text variant="error" size="sm" role="alert" $margin="1rem 0 0">
                    {error}
                </Text>
            )}
            <FlexContainer
                $alignItems="center"
                $flexWrap="wrap"
                $gap="1rem"
                $paddingTop="1.5rem"
                $marginTop="1.5rem"
                $borderTop="1px solid"
                $backgroundColor="inherit"
            >
                {isConfirmingDelete ? (
                    <>
                        <Text size="sm">{MY_REVIEW_TEXTS.DELETE_CONFIRM}</Text>
                        <Button
                            variant="danger"
                            size="sm"
                            loading={isDeleting}
                            loadingText={MY_REVIEW_TEXTS.DELETING}
                            onClick={onDelete}
                        >
                            {MY_REVIEW_TEXTS.DELETE_CONFIRM_YES}
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            disabled={isDeleting}
                            onClick={() => setIsConfirmingDelete(false)}
                        >
                            {MY_REVIEW_TEXTS.CANCEL}
                        </Button>
                    </>
                ) : (
                    <>
                        <S.ReviewActionBtn onClick={onEdit}>
                            <i className="fa-solid fa-pen"></i> {BOOK_REVIEWS_TEXTS.EDIT}
                        </S.ReviewActionBtn>
                        <S.ReviewActionBtn $danger onClick={() => setIsConfirmingDelete(true)}>
                            <i className="fa-solid fa-trash"></i> {BOOK_REVIEWS_TEXTS.DELETE}
                        </S.ReviewActionBtn>
                    </>
                )}
            </FlexContainer>
        </>
    );
};
