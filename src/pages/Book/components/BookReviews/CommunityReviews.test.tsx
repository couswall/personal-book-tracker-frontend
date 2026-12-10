import {beforeEach, describe, expect, it, vi} from 'vitest';
import {screen, waitFor, within} from '@testing-library/react';
import {ApiError} from '@api/apiError';
import * as reviewsApi from '@pages/Book/components/BookReviews/bookReviews.api';
import {
    BOOK_REVIEWS_TEXTS,
    MY_REVIEW_TEXTS,
    REVIEWS_PAGE_LIMIT,
} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    API_BOOK_ID,
    CURRENT_USER_ID,
    makePage,
    makeReview,
    makeReviews,
    renderBookReviews,
    resetReviewsApiMocks,
} from '@pages/Book/components/BookReviews/bookReviews.testUtils';

vi.mock('@pages/Book/components/BookReviews/bookReviews.api');

const api = vi.mocked(reviewsApi);
const loadMoreButton = () =>
    screen.queryByRole('button', {name: BOOK_REVIEWS_TEXTS.LOAD_MORE_REVIEWS});

describe('CommunityReviews', () => {
    beforeEach(() => {
        resetReviewsApiMocks();
    });

    it('shows the first page of reviews', async () => {
        api.getBookReviews.mockResolvedValue(makePage(makeReviews(1, 2)));
        renderBookReviews();

        expect(await screen.findByText('Review 1')).toBeInTheDocument();
        expect(screen.getByText('Review 2')).toBeInTheDocument();
        expect(screen.getAllByRole('article')).toHaveLength(2);
        expect(api.getBookReviews).toHaveBeenCalledWith(API_BOOK_ID, {
            page: 1,
            limit: REVIEWS_PAGE_LIMIT,
            sort: 'newest',
        });
        expect(loadMoreButton()).not.toBeInTheDocument();
    });

    it('loads the next page and hides the button when there is nothing left', async () => {
        api.getBookReviews
            .mockResolvedValueOnce(makePage(makeReviews(1, 10), 12))
            .mockResolvedValueOnce(makePage(makeReviews(11, 12), 12, 2));
        const {user} = renderBookReviews();

        await screen.findByText('Review 10');
        const button = loadMoreButton();
        if (!button) throw new Error('Load more button is missing');
        await user.click(button);

        expect(await screen.findByText('Review 12')).toBeInTheDocument();
        expect(screen.getAllByRole('article')).toHaveLength(12);
        expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
            page: 2,
            limit: REVIEWS_PAGE_LIMIT,
            sort: 'newest',
        });
        expect(loadMoreButton()).not.toBeInTheDocument();
    });

    it('skips a review that comes back again on the next page', async () => {
        api.getBookReviews
            .mockResolvedValueOnce(makePage(makeReviews(1, 10), 11))
            .mockResolvedValueOnce(makePage(makeReviews(10, 11), 11, 2));
        const {user} = renderBookReviews();

        await screen.findByText('Review 10');
        const button = loadMoreButton();
        if (!button) throw new Error('Load more button is missing');
        await user.click(button);

        expect(await screen.findByText('Review 11')).toBeInTheDocument();
        expect(screen.getAllByText('Review 10')).toHaveLength(1);
        expect(screen.getAllByRole('article')).toHaveLength(11);
    });

    it('loads more reviews from the right page after a card is removed', async () => {
        api.getBookReviews.mockResolvedValueOnce(makePage(makeReviews(1, 10), 12));
        api.likeReview.mockRejectedValue(new ApiError('Review not found', 404));
        const {user} = renderBookReviews();

        await screen.findByText('Review 1');
        const [firstCard] = screen.getAllByRole('article');
        await user.click(
            within(firstCard).getByRole('button', {name: BOOK_REVIEWS_TEXTS.LIKE_REVIEW})
        );
        await waitFor(() => expect(screen.queryByText('Review 1')).not.toBeInTheDocument());

        api.getBookReviews.mockResolvedValueOnce(makePage(makeReviews(2, 11), 11));
        await user.click(screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.LOAD_MORE_REVIEWS}));

        expect(await screen.findByText('Review 11')).toBeInTheDocument();
        expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
            page: 1,
            limit: REVIEWS_PAGE_LIMIT,
            sort: 'newest',
        });
        expect(screen.getAllByRole('article')).toHaveLength(10);

        api.getBookReviews.mockResolvedValueOnce(makePage(makeReviews(12, 12), 11, 2));
        await user.click(screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.LOAD_MORE_REVIEWS}));

        expect(await screen.findByText('Review 12')).toBeInTheDocument();
        expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
            page: 2,
            limit: REVIEWS_PAGE_LIMIT,
            sort: 'newest',
        });
        expect(screen.getAllByRole('article')).toHaveLength(11);
        expect(loadMoreButton()).not.toBeInTheDocument();
    });

    it('shows a message when nobody has reviewed the book', async () => {
        api.getBookReviews.mockResolvedValue(makePage([]));
        renderBookReviews();

        expect(
            await screen.findByText(BOOK_REVIEWS_TEXTS.NO_COMMUNITY_REVIEWS)
        ).toBeInTheDocument();
        expect(screen.queryByRole('article')).not.toBeInTheDocument();
    });

    it('shows the error when the reviews cannot be loaded', async () => {
        api.getBookReviews.mockRejectedValue(new ApiError('Could not load reviews', 500));
        renderBookReviews();

        expect(await screen.findByRole('alert')).toHaveTextContent('Could not load reviews');
        expect(screen.queryByText(BOOK_REVIEWS_TEXTS.NO_COMMUNITY_REVIEWS)).not.toBeInTheDocument();
    });

    it('reloads the list after I post my review', async () => {
        const myReview = makeReview(50, {user: {id: CURRENT_USER_ID, username: 'me'}});
        api.getBookReviews
            .mockResolvedValueOnce(makePage([makeReview(1)]))
            .mockResolvedValueOnce(makePage([myReview, makeReview(1)]));
        api.createReview.mockResolvedValue(myReview);
        const {user, pickRating, onReviewsChanged} = renderBookReviews();

        await screen.findByText('Review 1');
        pickRating(4);
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.SUBMIT_CREATE}));

        await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(2));
        expect(screen.getByText('me')).toBeInTheDocument();
        expect(api.getBookReviews).toHaveBeenCalledTimes(2);
        expect(onReviewsChanged).toHaveBeenCalledTimes(1);
    });
});
