import {KeyboardEvent, useState} from 'react';
import {Icon} from '@components/Icon/index';
import {
    getStarStates,
    STAR_COUNT,
    STAR_ICON_CLASS,
} from '@components/RatingStars/ratingStars.utils';
import * as S from '@components/RatingInput/ratingInput.styled';

export interface RatingInputProps {
    value: number | null;
    onChange: (rating: number) => void;
    ariaLabel: string;
    size?: string;
    disabled?: boolean;
}

const MIN_RATING = 1;
const RATING_STEP = 0.5;

const clampRating = (rating: number) => Math.max(MIN_RATING, Math.min(STAR_COUNT, rating));

const KEY_STEPS: Record<string, number> = {
    ArrowRight: RATING_STEP,
    ArrowUp: RATING_STEP,
    ArrowLeft: -RATING_STEP,
    ArrowDown: -RATING_STEP,
};

export const RatingInput = ({
    value,
    onChange,
    ariaLabel,
    size = '1.5rem',
    disabled = false,
}: RatingInputProps) => {
    const [hoverRating, setHoverRating] = useState<number | null>(null);
    const shownRating = hoverRating ?? value ?? 0;

    const select = (rating: number) => {
        if (!disabled) onChange(clampRating(rating));
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (disabled) return;
        const current = value ?? 0;
        let next: number | null = null;
        if (event.key in KEY_STEPS) next = current + KEY_STEPS[event.key];
        if (event.key === 'Home') next = MIN_RATING;
        if (event.key === 'End') next = STAR_COUNT;
        if (next === null) return;
        event.preventDefault();
        select(next);
    };

    const preview = (rating: number) => {
        if (!disabled) setHoverRating(clampRating(rating));
    };

    return (
        <S.StarsGroup
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label={ariaLabel}
            aria-valuemin={MIN_RATING}
            aria-valuemax={STAR_COUNT}
            aria-valuenow={value ?? undefined}
            aria-valuetext={value ? `${value} out of ${STAR_COUNT}` : 'No rating'}
            aria-disabled={disabled}
            $disabled={disabled}
            onKeyDown={handleKeyDown}
            onMouseLeave={() => setHoverRating(null)}
        >
            {getStarStates(shownRating).map((state, index) => (
                <S.Star key={index}>
                    <Icon className={STAR_ICON_CLASS[state]} variant="primary" $fontSize={size} />
                    <S.HalfHitArea
                        $side="left"
                        data-rating={index + RATING_STEP}
                        onMouseEnter={() => preview(index + RATING_STEP)}
                        onClick={() => select(index + RATING_STEP)}
                    />
                    <S.HalfHitArea
                        $side="right"
                        data-rating={index + 1}
                        onMouseEnter={() => preview(index + 1)}
                        onClick={() => select(index + 1)}
                    />
                </S.Star>
            ))}
        </S.StarsGroup>
    );
};
