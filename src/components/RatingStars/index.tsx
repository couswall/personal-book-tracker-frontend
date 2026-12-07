import styled from 'styled-components';
import {Icon} from '@components/Icon/index';
import {getStarStates, STAR_ICON_CLASS} from '@components/RatingStars/ratingStars.utils';

interface RatingStarsProps {
    rating: number;
    size?: string;
    $marginTop?: string;
}

const StarsRow = styled.div<{$marginTop?: string}>`
    display: flex;
    align-items: center;
    gap: 4px;
    margin-top: ${(props) => props.$marginTop};
`;

export const RatingStars = ({rating, size = '1rem', $marginTop}: RatingStarsProps) => (
    <StarsRow $marginTop={$marginTop}>
        {getStarStates(rating).map((state, index) => (
            <Icon
                key={index}
                className={STAR_ICON_CLASS[state]}
                variant="primary"
                $fontSize={size}
            />
        ))}
    </StarsRow>
);
