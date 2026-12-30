import {Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {getBarPercentage} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {IRatingBreakdownProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const RatingBreakdown = ({
    summary: {breakdown, total},
    selectedRating,
    onToggleRating,
}: IRatingBreakdownProps) => (
    <S.ProgressBarsCol role="group" aria-label={BOOK_REVIEWS_TEXTS.RATING_BREAKDOWN}>
        {breakdown.map(({stars, count}) => (
            <S.RatingBarButton
                key={stars}
                type="button"
                $active={stars === selectedRating}
                aria-pressed={stars === selectedRating}
                aria-label={BOOK_REVIEWS_TEXTS.FILTER_BY_STARS(stars, count)}
                onClick={() => onToggleRating(stars)}
            >
                <Text
                    size="sm"
                    weight="medium"
                    variant="muted"
                    $width="4rem"
                    $flexShrink="0"
                    $textAlign="left"
                >
                    {BOOK_REVIEWS_TEXTS.STARS(stars)}
                </Text>
                <S.ProgressBarTrack>
                    <S.ProgressBarFill $percentage={getBarPercentage(count, total)} />
                </S.ProgressBarTrack>
                <Text size="sm" weight="medium" $width="2.5rem" $textAlign="right">
                    {count}
                </Text>
            </S.RatingBarButton>
        ))}
    </S.ProgressBarsCol>
);
