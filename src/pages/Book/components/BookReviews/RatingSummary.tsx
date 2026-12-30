import {RatingStars, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {RatingBreakdown} from '@pages/Book/components/BookReviews/RatingBreakdown';
import {IRatingSummaryProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const RatingSummary = ({summary, ...ratingFilter}: IRatingSummaryProps) => (
    <S.RatingGrid>
        <S.GlobalScoreCol>
            {summary.total === 0 ? (
                <Text variant="muted" weight="medium">
                    {BOOK_REVIEWS_TEXTS.NO_REVIEWS_YET}
                </Text>
            ) : (
                <>
                    <S.BigScoreValue>{summary.averageRating.toFixed(1)}</S.BigScoreValue>
                    <RatingStars rating={summary.averageRating} size="1.125rem" />
                    <Text variant="muted" size="sm" weight="medium" $marginTop="0.5rem">
                        {BOOK_REVIEWS_TEXTS.TOTAL_REVIEWS(summary.total)}
                    </Text>
                </>
            )}
        </S.GlobalScoreCol>
        <RatingBreakdown summary={summary} {...ratingFilter} />
    </S.RatingGrid>
);
