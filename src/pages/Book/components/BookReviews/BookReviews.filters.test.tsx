import {beforeEach, describe, expect, it, vi} from 'vitest';
import {screen, waitFor, within} from '@testing-library/react';
import * as reviewsApi from '@pages/Book/components/BookReviews/bookReviews.api';
import {
    BOOK_REVIEWS_TEXTS,
    REVIEWS_PAGE_LIMIT,
} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    API_BOOK_ID,
    makePage,
    makeReview,
    makeReviews,
    makeSummary,
    renderBookReviews,
    resetReviewsApiMocks,
} from '@pages/Book/components/BookReviews/bookReviews.testUtils';
import {
    IPage,
    IReviewListItem,
    StarRating,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';

vi.mock('@pages/Book/components/BookReviews/bookReviews.api');

const api = vi.mocked(reviewsApi);
const sortButton = (name: string) => screen.getByRole('button', {name});
const bar = (stars: StarRating, count: number) =>
    screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.FILTER_BY_STARS(stars, count)});
const reviewTexts = () => screen.getAllByText(/^Review \d+$/).map((item) => item.textContent);

describe('Sorting and filtering community reviews', () => {
    beforeEach(() => {
        resetReviewsApiMocks();
        api.getReviewSummary.mockResolvedValue(makeSummary([4, 5, 0, 0, 1]));
    });

    it('starts with "Newest" and reloads page 1 when another sort is picked', async () => {
        api.getBookReviews
            .mockResolvedValueOnce(makePage(makeReviews(1, 2), 12))
            .mockResolvedValueOnce(makePage(makeReviews(11, 12), 12, 2))
            .mockResolvedValueOnce(makePage([makeReview(7), makeReview(3)], 12));
        const {user} = renderBookReviews();
        await screen.findByText('Review 2');
        expect(sortButton('Newest')).toHaveAttribute('aria-pressed', 'true');

        await user.click(screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.LOAD_MORE_REVIEWS}));
        await screen.findByText('Review 12');

        await user.click(sortButton('Most liked'));
        await waitFor(() => expect(reviewTexts()).toEqual(['Review 7', 'Review 3']));
        expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
            page: 1,
            limit: REVIEWS_PAGE_LIMIT,
            sort: 'most_liked',
        });
        expect(sortButton('Most liked')).toHaveAttribute('aria-pressed', 'true');
        expect(sortButton('Newest')).toHaveAttribute('aria-pressed', 'false');
    });

    it('keeps the star filter when the sort changes', async () => {
        api.getBookReviews.mockResolvedValue(makePage(makeReviews(1, 2)));
        const {user} = renderBookReviews();
        await screen.findByText('Review 1');

        await user.click(bar(4, 5));
        await user.click(sortButton('Oldest'));
        await waitFor(() =>
            expect(api.getBookReviews).toHaveBeenLastCalledWith(API_BOOK_ID, {
                page: 1,
                limit: REVIEWS_PAGE_LIMIT,
                rating: 4,
                sort: 'oldest',
            })
        );
    });

    it('"Show all" clears the star filter', async () => {
        api.getBookReviews.mockResolvedValue(makePage(makeReviews(1, 2)));
        const {user} = renderBookReviews();
        await screen.findByText('Review 1');
        expect(screen.queryByText(BOOK_REVIEWS_TEXTS.SHOW_ALL)).not.toBeInTheDocument();

        await user.click(bar(4, 5));
        expect(await screen.findByText(BOOK_REVIEWS_TEXTS.SHOWING_STARS(4))).toBeInTheDocument();

        await user.click(screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.SHOW_ALL}));
        await waitFor(() => expect(bar(4, 5)).toHaveAttribute('aria-pressed', 'false'));
        expect(screen.queryByText(BOOK_REVIEWS_TEXTS.SHOWING_STARS(4))).not.toBeInTheDocument();
        const [, lastParams] = api.getBookReviews.mock.lastCall ?? [];
        expect(lastParams).toEqual({
            page: 1,
            limit: REVIEWS_PAGE_LIMIT,
            rating: undefined,
            sort: 'newest',
        });
    });

    it('says when a star level has no reviews', async () => {
        api.getBookReviews
            .mockResolvedValueOnce(makePage(makeReviews(1, 2)))
            .mockResolvedValueOnce(makePage([]));
        const {user} = renderBookReviews();
        await screen.findByText('Review 1');

        await user.click(bar(2, 0));

        expect(
            await screen.findByText(BOOK_REVIEWS_TEXTS.NO_FILTERED_REVIEWS(2))
        ).toBeInTheDocument();
        expect(screen.queryByText(BOOK_REVIEWS_TEXTS.NO_COMMUNITY_REVIEWS)).not.toBeInTheDocument();
        expect(screen.queryByRole('article')).not.toBeInTheDocument();
    });

    it('keeps the list section in place while switching away from an empty star level', async () => {
        let answerSecondLevel: (page: IPage<IReviewListItem>) => void = () => undefined;
        api.getBookReviews
            .mockResolvedValueOnce(makePage(makeReviews(1, 2)))
            .mockResolvedValueOnce(makePage([]))
            .mockReturnValueOnce(new Promise((resolve) => (answerSecondLevel = resolve)));
        const {user, container} = renderBookReviews();
        await screen.findByText('Review 1');
        await user.click(bar(2, 0));
        await screen.findByText(BOOK_REVIEWS_TEXTS.NO_FILTERED_REVIEWS(2));

        await user.click(bar(1, 1));

        // Dimmed and busy, not swapped for the first-load spinner.
        expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument();
        answerSecondLevel(makePage([makeReview(9)]));
        expect(await screen.findByText('Review 9')).toBeInTheDocument();
    });

    it('updates the like count in place under "Most liked" without re-sorting', async () => {
        api.getBookReviews.mockResolvedValue(
            makePage([makeReview(1, {likeCount: 3}), makeReview(2, {likeCount: 3})])
        );
        api.likeReview.mockResolvedValue({likeCount: 4, likedByMe: true});
        const {user} = renderBookReviews();
        await screen.findByText('Review 1');
        await user.click(sortButton('Most liked'));
        await waitFor(() => expect(api.getBookReviews).toHaveBeenCalledTimes(2));
        await screen.findByText('Review 2');

        const [, secondCard] = screen.getAllByRole('article');
        await user.click(
            within(secondCard).getByRole('button', {name: BOOK_REVIEWS_TEXTS.LIKE_REVIEW})
        );

        expect(await within(secondCard).findByText('4')).toBeInTheDocument();
        expect(reviewTexts()).toEqual(['Review 1', 'Review 2']);
        expect(api.getBookReviews).toHaveBeenCalledTimes(2);
    });
});
