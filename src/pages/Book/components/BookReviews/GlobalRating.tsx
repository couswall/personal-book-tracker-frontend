import {BaseContainer, FlexContainer, LoadingSpinner, Text} from '@components/index';
import {RatingSummary} from '@pages/Book/components/BookReviews/RatingSummary';
import {IGlobalRatingProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const GlobalRating = ({summaryState, ...ratingFilter}: IGlobalRatingProps) => (
    <BaseContainer as="section">
        <BaseContainer
            backgroundColorVariant="secondary"
            $borderRadius="1rem"
            $padding="2.5rem"
            $lgPadding="1.5rem"
            $border="1px solid"
        >
            {summaryState.status === 'loading' && (
                <FlexContainer $justifyContent="center" $backgroundColor="inherit">
                    <LoadingSpinner $width="32px" />
                </FlexContainer>
            )}
            {summaryState.status === 'error' && (
                <Text variant="error" size="sm" role="alert">
                    {summaryState.message}
                </Text>
            )}
            {summaryState.status === 'ready' && (
                <RatingSummary summary={summaryState.summary} {...ratingFilter} />
            )}
        </BaseContainer>
    </BaseContainer>
);
