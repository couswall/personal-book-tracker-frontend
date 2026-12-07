import {useCallback} from 'react';
import {FlexContainer} from '@components/index';
import {YourReview} from '@pages/Book/components/BookReviews/YourReview';
import {GlobalRating} from '@pages/Book/components/BookReviews/GlobalRating';
import {CommunityReviews} from '@pages/Book/components/BookReviews/CommunityReviews';
import {useBookReviews} from '@pages/Book/components/BookReviews/useBookReviews';
import {IBookReviewsProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const BookReviews = ({
    apiBookId,
    averageRating,
    reviewCount,
    onReviewsChanged,
}: IBookReviewsProps) => {
    const {
        reviews,
        isLoading,
        isLoadingMore,
        error,
        hasMore,
        loadMore,
        refresh,
        patchReview,
        removeReview,
    } = useBookReviews(apiBookId);

    const handleMyReviewChanged = useCallback(() => {
        onReviewsChanged();
        refresh();
    }, [onReviewsChanged, refresh]);

    return (
        <FlexContainer $flexDirection="column" $gap="3rem" $marginTop="3rem">
            <GlobalRating averageRating={averageRating} reviewCount={reviewCount} />
            <YourReview apiBookId={apiBookId} onReviewChanged={handleMyReviewChanged} />
            <CommunityReviews
                reviews={reviews}
                isLoading={isLoading}
                isLoadingMore={isLoadingMore}
                error={error}
                hasMore={hasMore}
                onLoadMore={loadMore}
                onReviewChange={patchReview}
                onReviewNotFound={removeReview}
            />
        </FlexContainer>
    );
};
