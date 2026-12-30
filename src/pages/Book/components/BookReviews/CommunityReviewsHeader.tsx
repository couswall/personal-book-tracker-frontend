import {Button, FlexContainer, Text, TitleH4} from '@components/index';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {ReviewsSortBy} from '@pages/Book/components/BookReviews/ReviewsSortBy';
import {ICommunityReviewsHeaderProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const CommunityReviewsHeader = ({filters}: ICommunityReviewsHeaderProps) => (
    <>
        <FlexContainer
            $justifyContent="space-between"
            $alignItems="center"
            $flexWrap="wrap"
            $gap="1rem"
            $marginBottom="2rem"
            $backgroundColor="inherit"
        >
            <TitleH4>{BOOK_REVIEWS_TEXTS.COMMUNITY_REVIEWS_TITLE}</TitleH4>
            <ReviewsSortBy sort={filters.sort} onSortChange={filters.setSort} />
        </FlexContainer>

        {filters.rating !== undefined && (
            <FlexContainer
                $alignItems="center"
                $gap="0.75rem"
                $marginBottom="1.5rem"
                $backgroundColor="inherit"
            >
                <Text size="sm" weight="medium">
                    {BOOK_REVIEWS_TEXTS.SHOWING_STARS(filters.rating)}
                </Text>
                <Button type="button" variant="outline" size="sm" onClick={filters.clearRating}>
                    {BOOK_REVIEWS_TEXTS.SHOW_ALL}
                </Button>
            </FlexContainer>
        )}
    </>
);
