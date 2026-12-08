import {
    BaseContainer,
    Button,
    FlexContainer,
    LoadingSpinner,
    Text,
    TitleH4,
} from '@components/index';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {ReviewCard} from '@pages/Book/components/BookReviews/ReviewCard';
import {ICommunityReviewsProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const CommunityReviews = ({
    reviews,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    onLoadMore,
    onReviewChange,
    onReviewNotFound,
}: ICommunityReviewsProps) => (
    <BaseContainer as="section">
        <TitleH4 $marginBottom="2rem">{BOOK_REVIEWS_TEXTS.COMMUNITY_REVIEWS_TITLE}</TitleH4>

        {isLoading ? (
            <FlexContainer $justifyContent="center">
                <LoadingSpinner $width="32px" />
            </FlexContainer>
        ) : (
            <>
                {reviews.length === 0 && !error && (
                    <Text variant="muted">{BOOK_REVIEWS_TEXTS.NO_COMMUNITY_REVIEWS}</Text>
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
