import {Button, FlexContainer, Text} from '@components/index';
import {
    BOOK_REVIEWS_TEXTS,
    REVIEW_SORT_OPTIONS,
} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {IReviewsSortByProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const ReviewsSortBy = ({sort, onSortChange}: IReviewsSortByProps) => (
    <FlexContainer $alignItems="center" $gap="0.5rem" $flexWrap="wrap" $backgroundColor="inherit">
        <Text size="sm" variant="muted" aria-hidden="true">
            {BOOK_REVIEWS_TEXTS.SORT_BY}
        </Text>
        <FlexContainer
            role="group"
            aria-label={BOOK_REVIEWS_TEXTS.SORT_REVIEWS}
            $gap="0.25rem"
            $backgroundColor="inherit"
        >
            {REVIEW_SORT_OPTIONS.map(({value, label}) => (
                <Button
                    key={value}
                    type="button"
                    size="sm"
                    variant={value === sort ? 'primary' : 'ghost'}
                    aria-pressed={value === sort}
                    onClick={() => onSortChange(value)}
                >
                    {label}
                </Button>
            ))}
        </FlexContainer>
    </FlexContainer>
);
