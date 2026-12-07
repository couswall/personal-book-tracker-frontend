import {FlexContainer} from '@components/index';
import {YourReview} from '@pages/Book/components/BookReviews/YourReview';
import {GlobalRating} from '@pages/Book/components/BookReviews/GlobalRating';
import {CommunityReviews} from '@pages/Book/components/BookReviews/CommunityReviews';
import {IBookReviewsProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const BookReviews = ({
    apiBookId,
    averageRating,
    reviewCount,
    onReviewsChanged,
}: IBookReviewsProps) => (
    <FlexContainer $flexDirection="column" $gap="3rem" $marginTop="3rem">
        <GlobalRating averageRating={averageRating} reviewCount={reviewCount} />
        <YourReview apiBookId={apiBookId} onReviewChanged={onReviewsChanged} />
        <CommunityReviews />
    </FlexContainer>
);
