import {FlexContainer, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {RATING_BARS} from '@pages/Book/components/BookReviews/bookReviews.constants';

// Not rendered yet: the API does not return a per-star rating distribution.
export const RatingBreakdown = () => (
    <S.ProgressBarsCol>
        {RATING_BARS.map(({label, percentage, opacity, white}) => (
            <FlexContainer $alignItems="center" $gap="1rem" key={label} $backgroundColor="inherit">
                <Text size="sm" weight="medium" variant="muted" $width="3rem" $flexShrink="0">
                    {label}
                </Text>
                <S.ProgressBarTrack>
                    <S.ProgressBarFill
                        $percentage={percentage}
                        $opacity={opacity}
                        style={white ? {backgroundColor: '#fff'} : undefined}
                    />
                </S.ProgressBarTrack>
                <Text size="sm" weight="medium" $width="3rem" $textAlign="right" $opacity="0.8">
                    {percentage}%
                </Text>
            </FlexContainer>
        ))}
    </S.ProgressBarsCol>
);
