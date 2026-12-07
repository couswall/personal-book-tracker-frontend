import {BaseContainer, FlexContainer, RatingStars, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {IGlobalRatingProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const GlobalRating = ({averageRating, reviewCount}: IGlobalRatingProps) => (
    <BaseContainer as="section">
        <BaseContainer
            backgroundColorVariant="secondary"
            $borderRadius="1rem"
            $padding="2.5rem"
            $lgPadding="1.5rem"
            $border="1px solid"
        >
            {reviewCount === 0 ? (
                <Text variant="muted" weight="medium">
                    {BOOK_REVIEWS_TEXTS.NO_REVIEWS_YET}
                </Text>
            ) : (
                <FlexContainer
                    $alignItems="center"
                    $gap="1.5rem"
                    $flexWrap="wrap"
                    $backgroundColor="inherit"
                >
                    <S.BigScoreValue>{averageRating.toFixed(1)}</S.BigScoreValue>
                    <BaseContainer $backgroundColor="inherit">
                        <RatingStars rating={averageRating} size="1.125rem" />
                        <Text variant="muted" size="sm" weight="medium" $marginTop="0.5rem">
                            {BOOK_REVIEWS_TEXTS.TOTAL_REVIEWS(reviewCount)}
                        </Text>
                    </BaseContainer>
                </FlexContainer>
            )}
        </BaseContainer>
    </BaseContainer>
);
