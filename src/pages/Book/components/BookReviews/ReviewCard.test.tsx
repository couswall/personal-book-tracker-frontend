import {beforeEach, describe, expect, it, vi} from 'vitest';
import {act, screen, waitFor, within} from '@testing-library/react';
import {ApiError} from '@api/apiError';
import * as reviewsApi from '@pages/Book/components/BookReviews/bookReviews.api';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {ILikeStatus} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {
    makePage,
    makeReview,
    renderBookReviews,
} from '@pages/Book/components/BookReviews/bookReviews.testUtils';

vi.mock('@pages/Book/components/BookReviews/bookReviews.api');

const api = vi.mocked(reviewsApi);
const likeButton = () => screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.LIKE_REVIEW});
const unlikeButton = () => screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.UNLIKE_REVIEW});

const pendingLike = () => {
    let resolveLike: (like: ILikeStatus) => void = () => {};
    api.likeReview.mockReturnValue(
        new Promise<ILikeStatus>((resolve) => {
            resolveLike = resolve;
        })
    );
    return (like: ILikeStatus) => act(async () => resolveLike(like));
};

describe('ReviewCard likes', () => {
    beforeEach(() => {
        vi.resetAllMocks();
        api.getMyReview.mockResolvedValue(null);
    });

    it('adds one straight away and then shows the count from the server', async () => {
        api.getBookReviews.mockResolvedValue(makePage([makeReview(1, {likeCount: 3})]));
        const resolveLike = pendingLike();
        const {user} = renderBookReviews();

        await screen.findByText('Review 1');
        await user.click(likeButton());

        expect(unlikeButton()).toHaveTextContent('4');
        expect(unlikeButton()).toHaveAttribute('aria-pressed', 'true');
        expect(api.likeReview).toHaveBeenCalledWith(1);

        await resolveLike({likeCount: 7, likedByMe: true});

        expect(unlikeButton()).toHaveTextContent('7');
    });

    it('removes my like', async () => {
        api.getBookReviews.mockResolvedValue(
            makePage([makeReview(1, {likeCount: 4, likedByMe: true})])
        );
        api.unlikeReview.mockResolvedValue({likeCount: 3, likedByMe: false});
        const {user} = renderBookReviews();

        await screen.findByText('Review 1');
        await user.click(unlikeButton());

        await waitFor(() => expect(likeButton()).toHaveTextContent('3'));
        expect(likeButton()).toHaveAttribute('aria-pressed', 'false');
        expect(api.unlikeReview).toHaveBeenCalledWith(1);
        expect(api.likeReview).not.toHaveBeenCalled();
    });

    it('sends only one request on a fast double click', async () => {
        api.getBookReviews.mockResolvedValue(makePage([makeReview(1, {likeCount: 3})]));
        const resolveLike = pendingLike();
        const {user} = renderBookReviews();

        await screen.findByText('Review 1');
        await user.dblClick(likeButton());

        expect(api.likeReview).toHaveBeenCalledTimes(1);
        expect(api.unlikeReview).not.toHaveBeenCalled();
        expect(unlikeButton()).toBeDisabled();

        await resolveLike({likeCount: 4, likedByMe: true});

        expect(unlikeButton()).toBeEnabled();
        expect(unlikeButton()).toHaveTextContent('4');
    });

    it('puts the count back and shows the error when the like fails', async () => {
        api.getBookReviews.mockResolvedValue(makePage([makeReview(1, {likeCount: 3})]));
        api.likeReview.mockRejectedValue(new ApiError('Could not like the review', 500));
        const {user} = renderBookReviews();

        await screen.findByText('Review 1');
        await user.click(likeButton());

        expect(await screen.findByRole('alert')).toHaveTextContent('Could not like the review');
        expect(likeButton()).toHaveTextContent('3');
        expect(likeButton()).toHaveAttribute('aria-pressed', 'false');
    });

    it('removes the card when the review no longer exists', async () => {
        api.getBookReviews.mockResolvedValue(makePage([makeReview(1), makeReview(2)]));
        api.likeReview.mockRejectedValue(new ApiError('Review not found', 404));
        const {user} = renderBookReviews();

        await screen.findByText('Review 1');
        const [firstCard] = screen.getAllByRole('article');
        await user.click(
            within(firstCard).getByRole('button', {name: BOOK_REVIEWS_TEXTS.LIKE_REVIEW})
        );

        await waitFor(() => expect(screen.queryByText('Review 1')).not.toBeInTheDocument());
        expect(screen.getAllByRole('article')).toHaveLength(1);
        expect(screen.getByText('Review 2')).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
});
