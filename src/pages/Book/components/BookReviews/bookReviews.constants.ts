export const BOOK_REVIEWS_TEXTS = {
    YOUR_REVIEW_BADGE: 'Your Review',
    EDIT: 'Edit',
    DELETE: 'Delete',
    WRITE_REVIEW: 'Write a Review',
    COMMUNITY_REVIEWS_TITLE: 'Community Reviews',
    SORT_BY: 'Sort by:',
    MOST_HELPFUL: 'Most Helpful',
    VERIFIED_PURCHASE: 'Verified Purchase',
    HELPFUL: (count: number) => `Helpful (${count})`,
    REPLY: 'Reply',
    LOAD_MORE_REVIEWS: 'Load more reviews',
    NO_REVIEWS_YET: 'No reviews yet',
    TOTAL_REVIEWS: (count: number) => `${count} ${count === 1 ? 'review' : 'reviews'}`,
};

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

export const AVATAR_URL =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBSSXSJ8MaJ1EsShAO28sa_EwbtiqSO-7L-elfvDMA8OflYJhlNQgqfXxgFrakihXCwa5bFmOPKgMvNo7CGen3SjnPce8WtGnftBbys8ttD7FMyBioSVU29kYT_n0Eyhnmhnndzk1t9lsW0Odn6xfospEUKgJnMR0pDN4qujQboRtmMVVL0ycy0gnOjSCuft81_a4V08tH_UM9vzKJ-7bNiVB-c2jOTFK31jXSeZtHldX1bZojCzxo-UnHk81VC-HDaxBubc6TQDlA';

export const RATING_BARS = [
    {label: '5 Stars', percentage: 78, opacity: 1},
    {label: '4 Stars', percentage: 15, opacity: 0.7},
    {label: '3 Stars', percentage: 4, opacity: 0.4},
    {label: '2 Stars', percentage: 2, opacity: 0.1, white: true},
    {label: '1 Stars', percentage: 1, opacity: 0.1, white: true},
];

export const COMMUNITY_REVIEWS = [
    {
        name: 'Sarah Jenkins',
        date: 'September 12, 2025',
        verified: true,
        stars: 5,
        heading: 'A Masterpiece of Hard Sci-Fi',
        body: "Absolutely phenomenal. Andy Weir does it again. The scientific accuracy paired with such an emotional core was just perfect. The friendship that develops in this book is one of my favorites in all of literature. I couldn't put it down!",
        helpful: 24,
    },
    {
        name: 'Alex Rivera',
        date: 'August 28, 2025',
        verified: false,
        stars: 4,
        heading: 'Great follow-up to The Martian',
        body: "A bit slower than The Martian at the start, but once it picks up, it's impossible to put down. Ryland is a great protagonist, though he felt a bit familiar at times. The mystery of the mission was executed brilliantly. High stakes and high intelligence!",
        helpful: 8,
    },
];
