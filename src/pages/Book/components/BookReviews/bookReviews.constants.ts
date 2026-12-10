import {ReviewSort, StarRating} from '@pages/Book/components/BookReviews/bookReviews.interfaces';

export const BOOK_REVIEWS_TEXTS = {
    YOUR_REVIEW_BADGE: 'Your Review',
    EDIT: 'Edit',
    DELETE: 'Delete',
    WRITE_REVIEW: 'Write a Review',
    COMMUNITY_REVIEWS_TITLE: 'Community Reviews',
    SORT_BY: 'Sort by:',
    SORT_REVIEWS: 'Sort reviews',
    SHOWING_STARS: (stars: StarRating) => `Showing ${stars}-star reviews`,
    SHOW_ALL: 'Show all',
    NO_FILTERED_REVIEWS: (stars: StarRating) => `No ${stars}-star reviews yet`,
    LIKE_REVIEW: 'Like this review',
    UNLIKE_REVIEW: 'Unlike this review',
    COMMENTS: (count: number) => `Comments (${count})`,
    NO_COMMUNITY_REVIEWS: 'No one has reviewed this book yet. Be the first!',
    LOADING_MORE: 'Loading...',
    LOAD_MORE_REVIEWS: 'Load more reviews',
    NO_REVIEWS_YET: 'No reviews yet',
    TOTAL_REVIEWS: (count: number) => `${count} ${count === 1 ? 'review' : 'reviews'}`,
    RATING_BREAKDOWN: 'Rating breakdown',
    STARS: (stars: StarRating) => `${stars} ${stars === 1 ? 'star' : 'stars'}`,
    FILTER_BY_STARS: (stars: StarRating, count: number) =>
        `Show ${stars}-star reviews (${count} ${count === 1 ? 'review' : 'reviews'})`,
};

export const REVIEW_TEXT_ID = 'my-review-text';

export const MY_REVIEW_TEXTS = {
    WRITE_TITLE: 'Write a review',
    EDIT_TITLE: 'Edit your review',
    RATING_LABEL: 'Your rating',
    REVIEW_LABEL: 'Your review (optional)',
    REVIEW_PLACEHOLDER: 'What did you think of this book?',
    CHAR_COUNT: (count: number, max: number) => `${count}/${max}`,
    SUBMIT_CREATE: 'Post review',
    SUBMIT_EDIT: 'Save changes',
    SAVING: 'Saving...',
    CANCEL: 'Cancel',
    RATED: (rating: number) => `You rated it ${rating} ${rating === 1 ? 'star' : 'stars'}`,
    WRITTEN_ON: (date: string) => `Written on ${date}`,
    EDITED_ON: (date: string) => `Edited on ${date}`,
    DELETE_CONFIRM: 'Delete your review? Its likes and comments will be deleted too.',
    DELETE_CONFIRM_YES: 'Yes, delete',
    DELETING: 'Deleting...',
    ALREADY_REVIEWED_INFO: 'You have already reviewed this book. You can edit your review here.',
};

export const REVIEW_LIMITS = {
    MIN_RATING: 1,
    MAX_RATING: 5,
    REVIEW_MAX_LENGTH: 5000,
};

export const REVIEW_FORM_ERRORS = {
    RATING_REQUIRED: 'Choose a rating from 1 to 5 stars',
    RATING_STEP: 'Rating must be between 1 and 5 in steps of 0.5',
    REVIEW_MAX_LENGTH: `Your review can have at most ${REVIEW_LIMITS.REVIEW_MAX_LENGTH} characters`,
};

export const REVIEWS_PAGE_LIMIT = 10;

export const DEFAULT_REVIEW_SORT: ReviewSort = 'newest';

export const REVIEW_SORT_OPTIONS: {value: ReviewSort; label: string}[] = [
    {value: 'newest', label: 'Newest'},
    {value: 'oldest', label: 'Oldest'},
    {value: 'most_liked', label: 'Most liked'},
];
