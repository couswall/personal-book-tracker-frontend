import {BaseContainer, Button, FlexContainer, LoadingSpinner, Text} from '@components/index';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {getEmptyReviewsText} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {ReviewCard} from '@pages/Book/components/BookReviews/ReviewCard';
import {CommunityReviewsHeader} from '@pages/Book/components/BookReviews/CommunityReviewsHeader';
import {ICommunityReviewsProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const CommunityReviews = ({
    reviews,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    filters,
    onLoadMore,
    onReviewChange,
    onReviewNotFound,
}: ICommunityReviewsProps) => (
    <BaseContainer as="section">
        <CommunityReviewsHeader filters={filters} />

        {isLoading ? (
            <FlexContainer $justifyContent="center">
                <LoadingSpinner $width="32px" />
            </FlexContainer>
        ) : (
            <>
                {reviews.length === 0 && !error && (
                    <Text variant="muted">{getEmptyReviewsText(filters.rating)}</Text>
                )}

                <FlexContainer $flexDirection="column" $gap="1.5rem" $backgroundColor="inherit">
                    {reviews.map((review) => (
                        <ReviewCard
                            key={review.id}
                            review={review}
                            onReviewChange={onReviewChange}
                            onReviewNotFound={onReviewNotFound}
                        />
                    ))}
                </FlexContainer>

                {error && (
                    <Text variant="error" size="sm" role="alert" $marginTop="1rem">
                        {error}
                    </Text>
                )}

                {hasMore && (
                    <Button
                        variant="ghost"
                        $marginTop="2rem"
                        $width="100%"
                        loading={isLoadingMore}
                        loadingText={BOOK_REVIEWS_TEXTS.LOADING_MORE}
                        onClick={onLoadMore}
                    >
                        {BOOK_REVIEWS_TEXTS.LOAD_MORE_REVIEWS}
                    </Button>
                )}
            </>
        )}
    </BaseContainer>
);
