import {useCallback} from 'react';
import {FlexContainer} from '@components/index';
import {YourReview} from '@pages/Book/components/BookReviews/YourReview';
import {GlobalRating} from '@pages/Book/components/BookReviews/GlobalRating';
import {CommunityReviews} from '@pages/Book/components/BookReviews/CommunityReviews';
import {useBookReviews} from '@pages/Book/components/BookReviews/useBookReviews';
import {useReviewFilters} from '@pages/Book/components/BookReviews/useReviewFilters';
import {IBookReviewsProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const BookReviews = ({
    apiBookId,
    summary: {summaryState, refreshSummary},
}: IBookReviewsProps) => {
    const filters = useReviewFilters();
    const {
        reviews,
        isInitialLoad,
        isRefreshing,
        isLoadingMore,
        error,
        hasMore,
        loadMore,
        refresh,
        patchReview,
        removeReview,
    } = useBookReviews(apiBookId, filters);

    const handleMyReviewChanged = useCallback(() => {
        refreshSummary();
        refresh();
    }, [refreshSummary, refresh]);

    return (
        <FlexContainer $flexDirection="column" $gap="3rem" $marginTop="3rem">
            <GlobalRating
                summaryState={summaryState}
                selectedRating={filters.rating}
                onToggleRating={filters.toggleRating}
            />
            <YourReview apiBookId={apiBookId} onReviewChanged={handleMyReviewChanged} />
            <CommunityReviews
                reviews={reviews}
                isInitialLoad={isInitialLoad}
                isRefreshing={isRefreshing}
                isLoadingMore={isLoadingMore}
                error={error}
                hasMore={hasMore}
                filters={filters}
                onLoadMore={loadMore}
                onReviewChange={patchReview}
                onReviewNotFound={removeReview}
            />
        </FlexContainer>
    );
};
