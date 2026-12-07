import {Button, FlexContainer, Icon, Text} from '@components/index';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';

// Not rendered yet: the API only returns reviews newest first.
export const ReviewsSortBy = () => (
    <FlexContainer $alignItems="center" $gap="0.75rem">
        <Text size="sm" variant="muted">
            {BOOK_REVIEWS_TEXTS.SORT_BY}
        </Text>
        <Button
            variant="outline"
            size="sm"
            rightIcon={<Icon className="fa-solid fa-chevron-down" $fontColor="inherit" />}
        >
            {BOOK_REVIEWS_TEXTS.MOST_HELPFUL}
        </Button>
    </FlexContainer>
);
