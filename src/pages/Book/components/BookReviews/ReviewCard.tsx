import {useState} from 'react';
import {BaseContainer, FlexContainer, RatingStars, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {formatReviewDate, getInitials} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {useReviewLike} from '@pages/Book/components/BookReviews/useReviewLike';
import {ReviewComments} from '@pages/Book/components/BookReviews/ReviewComments';
import {IReviewCardProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const ReviewCard = ({review, onReviewChange, onReviewNotFound}: IReviewCardProps) => {
    const [isCommentsOpen, setIsCommentsOpen] = useState(false);
    const {isLiking, error, toggleLike} = useReviewLike({
        review,
        onReviewChange,
        onReviewNotFound,
    });

    return (
        <S.ReviewCard as="article">
            <FlexContainer
                $alignItems="center"
                $justifyContent="space-between"
                $flexWrap="wrap"
                $gap="0.75rem"
                $marginBottom="1.5rem"
                $backgroundColor="inherit"
            >
                <FlexContainer $alignItems="center" $gap="1rem" $backgroundColor="inherit">
                    <S.AvatarInitials aria-hidden="true">
                        {getInitials(review.user.username)}
                    </S.AvatarInitials>
                    <BaseContainer $backgroundColor="inherit">
                        <Text weight="bold">{review.user.username}</Text>
                        <S.ReviewDateText>{formatReviewDate(review.createdAt)}</S.ReviewDateText>
                    </BaseContainer>
                </FlexContainer>
                <RatingStars rating={review.rating} />
            </FlexContainer>

            {review.review && (
                <Text $opacity="0.8" $lineHeight="1.625" $whiteSpace="pre-line">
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
                $gap="1.5rem"
                $backgroundColor="inherit"
                $paddingTop="1rem"
                $marginTop="1rem"
                $borderTop="1px solid"
            >
                <S.InteractionBtn
                    className="helpful"
                    $active={review.likedByMe}
                    aria-pressed={review.likedByMe}
                    aria-label={
                        review.likedByMe
                            ? BOOK_REVIEWS_TEXTS.UNLIKE_REVIEW
                            : BOOK_REVIEWS_TEXTS.LIKE_REVIEW
                    }
                    disabled={isLiking}
                    onClick={toggleLike}
                >
                    <S.HelpfulIconWrapper>
                        <i
                            className={`${review.likedByMe ? 'fa-solid' : 'fa-regular'} fa-thumbs-up`}
                        ></i>
                    </S.HelpfulIconWrapper>
                    {review.likeCount}
                </S.InteractionBtn>
                <S.InteractionBtn
                    aria-expanded={isCommentsOpen}
                    onClick={() => setIsCommentsOpen((open) => !open)}
                >
                    <i className="fa-regular fa-comment"></i>
                    {BOOK_REVIEWS_TEXTS.COMMENTS(review.commentCount)}
                </S.InteractionBtn>
            </FlexContainer>

            {isCommentsOpen && (
                <ReviewComments
                    reviewId={review.id}
                    onReviewChange={onReviewChange}
                    onReviewNotFound={onReviewNotFound}
                />
            )}
        </S.ReviewCard>
    );
};
