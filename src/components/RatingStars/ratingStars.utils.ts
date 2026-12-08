export const STAR_COUNT = 5;

type StarState = 'full' | 'half' | 'empty';

export const STAR_ICON_CLASS: Record<StarState, string> = {
    full: 'fa-solid fa-star',
    half: 'fa-solid fa-star-half-stroke',
    empty: 'fa-regular fa-star',
};

export const getStarStates = (rating: number): StarState[] => {
    const clampedRating = Math.max(0, Math.min(STAR_COUNT, rating));

    return Array.from({length: STAR_COUNT}, (_, index) => {
        const diff = clampedRating - index;
        if (diff >= 1) return 'full';
        if (diff >= 0.5) return 'half';
        return 'empty';
    });
};
