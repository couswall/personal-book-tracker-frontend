import {describe, expect, it} from 'vitest';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    getBarPercentage,
    getEmptyReviewsText,
} from '@pages/Book/components/BookReviews/bookReviews.utils';

describe('bookReviews.utils', () => {
    it('sizes each bar as its share of all reviews, and empty when there are none', () => {
        expect(getBarPercentage(3, 12)).toBe(25);
        expect(getBarPercentage(0, 12)).toBe(0);
        expect(getBarPercentage(0, 0)).toBe(0);
    });

    it('names the star level in the empty message only when a filter is active', () => {
        expect(getEmptyReviewsText(undefined)).toBe(BOOK_REVIEWS_TEXTS.NO_COMMUNITY_REVIEWS);
        expect(getEmptyReviewsText(2)).toBe(BOOK_REVIEWS_TEXTS.NO_FILTERED_REVIEWS(2));
    });
});
