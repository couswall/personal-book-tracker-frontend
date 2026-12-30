import {BookReviews} from '@pages/Book/components/BookReviews/BookReviews';
import {useReviewSummary} from '@pages/Book/components/BookReviews/useReviewSummary';

// Owns the review summary the way the Book page does, so BookReviews can be tested alone.
export const BookReviewsWithSummary = ({apiBookId}: {apiBookId: string}) => (
    <BookReviews apiBookId={apiBookId} summary={useReviewSummary(apiBookId)} />
);
