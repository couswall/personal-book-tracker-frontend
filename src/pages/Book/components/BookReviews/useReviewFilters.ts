import {useCallback, useState} from 'react';
import {DEFAULT_REVIEW_SORT} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {ReviewSort, StarRating} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {IReviewFilters} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const useReviewFilters = (): IReviewFilters => {
    const [rating, setRating] = useState<StarRating>();
    const [sort, setSort] = useState<ReviewSort>(DEFAULT_REVIEW_SORT);

    const toggleRating = useCallback((stars: StarRating) => {
        setRating((current) => (current === stars ? undefined : stars));
    }, []);

    const clearRating = useCallback(() => setRating(undefined), []);

    return {rating, sort, setSort, toggleRating, clearRating};
};
