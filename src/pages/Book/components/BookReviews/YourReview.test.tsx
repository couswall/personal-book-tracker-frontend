import {beforeEach, describe, expect, it, vi} from 'vitest';
import {fireEvent, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {YourReview} from '@pages/Book/components/BookReviews/YourReview';
import {renderWithProviders} from '@src/testUtils/renderWithProviders';
import {ApiError} from '@api/apiError';
import {API_ERROR_MSGS} from '@constants/errorMessages';
import * as reviewsApi from '@pages/Book/components/BookReviews/bookReviews.api';
import {
    BOOK_REVIEWS_TEXTS,
    MY_REVIEW_TEXTS,
    REVIEW_FORM_ERRORS,
} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {IReviewListItem} from '@pages/Book/components/BookReviews/bookReviews.interfaces';

vi.mock('@pages/Book/components/BookReviews/bookReviews.api');

const api = vi.mocked(reviewsApi);
const apiBookId = 'OXf3o_EBrxYC';
const onReviewChanged = vi.fn();

const myReview: IReviewListItem = {
    id: 12,
    rating: 4.5,
    review: 'Great book',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    user: {id: 7, username: 'jane'},
    likeCount: 0,
    commentCount: 0,
    likedByMe: false,
};

const renderYourReview = () => {
    const view = renderWithProviders(
        <YourReview apiBookId={apiBookId} onReviewChanged={onReviewChanged} />
    );
    const pickRating = (rating: number) => {
        const target = view.container.querySelector(`[data-rating="${rating}"]`);
        if (!target) throw new Error(`No hit area for ${rating}`);
        fireEvent.click(target);
    };
    return {user: userEvent.setup(), pickRating};
};

describe('YourReview', () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    it('creates a review and then shows it', async () => {
        api.getMyReview.mockResolvedValue(null);
        api.createReview.mockResolvedValue({...myReview, review: null});
        const {user, pickRating} = renderYourReview();

        await screen.findByText(MY_REVIEW_TEXTS.WRITE_TITLE);
        pickRating(4.5);
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.SUBMIT_CREATE}));

        expect(await screen.findByText(MY_REVIEW_TEXTS.RATED(4.5))).toBeInTheDocument();
        expect(api.createReview).toHaveBeenCalledWith({apiBookId, rating: 4.5, review: null});
        expect(onReviewChanged).toHaveBeenCalledTimes(1);
    });

    it('requires a rating before submitting', async () => {
        api.getMyReview.mockResolvedValue(null);
        const {user} = renderYourReview();

        await screen.findByText(MY_REVIEW_TEXTS.WRITE_TITLE);
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.SUBMIT_CREATE}));

        expect(await screen.findByText(REVIEW_FORM_ERRORS.RATING_REQUIRED)).toBeInTheDocument();
        expect(api.createReview).not.toHaveBeenCalled();
    });

    it('switches to editing the existing review when the book was already reviewed', async () => {
        api.getMyReview.mockResolvedValueOnce(null).mockResolvedValueOnce(myReview);
        api.createReview.mockRejectedValue(new ApiError(API_ERROR_MSGS.ALREADY_REVIEWED, 400));
        const {user, pickRating} = renderYourReview();

        await screen.findByText(MY_REVIEW_TEXTS.WRITE_TITLE);
        pickRating(3);
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.SUBMIT_CREATE}));

        expect(await screen.findByText(MY_REVIEW_TEXTS.EDIT_TITLE)).toBeInTheDocument();
        expect(screen.getByText(MY_REVIEW_TEXTS.ALREADY_REVIEWED_INFO)).toBeInTheDocument();
        expect(screen.getByDisplayValue('Great book')).toBeInTheDocument();
        expect(onReviewChanged).not.toHaveBeenCalled();
    });

    it('edits the review and sends null when the text is cleared', async () => {
        api.getMyReview.mockResolvedValue(myReview);
        api.updateReview.mockResolvedValue({...myReview, review: null});
        const {user} = renderYourReview();

        await user.click(await screen.findByRole('button', {name: BOOK_REVIEWS_TEXTS.EDIT}));
        await user.clear(screen.getByLabelText(MY_REVIEW_TEXTS.REVIEW_LABEL));
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.SUBMIT_EDIT}));

        expect(await screen.findByText(MY_REVIEW_TEXTS.RATED(4.5))).toBeInTheDocument();
        expect(api.updateReview).toHaveBeenCalledWith(12, {rating: 4.5, review: null});
        expect(screen.queryByText('Great book')).not.toBeInTheDocument();
    });

    it('deletes the review after confirming', async () => {
        api.getMyReview.mockResolvedValue(myReview);
        api.deleteReview.mockResolvedValue({
            id: 12,
            bookId: 3,
            userId: 7,
            rating: 4.5,
            review: 'Great book',
            createdAt: myReview.createdAt,
            updatedAt: myReview.updatedAt,
        });
        const {user} = renderYourReview();

        await user.click(await screen.findByRole('button', {name: BOOK_REVIEWS_TEXTS.DELETE}));
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.DELETE_CONFIRM_YES}));

        expect(await screen.findByText(MY_REVIEW_TEXTS.WRITE_TITLE)).toBeInTheDocument();
        expect(api.deleteReview).toHaveBeenCalledWith(12);
        expect(onReviewChanged).toHaveBeenCalledTimes(1);
    });

    it('treats a 404 on delete as already deleted', async () => {
        api.getMyReview.mockResolvedValue(myReview);
        api.deleteReview.mockRejectedValue(new ApiError('Review not found', 404));
        const {user} = renderYourReview();

        await user.click(await screen.findByRole('button', {name: BOOK_REVIEWS_TEXTS.DELETE}));
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.DELETE_CONFIRM_YES}));

        expect(await screen.findByText(MY_REVIEW_TEXTS.WRITE_TITLE)).toBeInTheDocument();
        expect(onReviewChanged).toHaveBeenCalledTimes(1);
    });

    it('shows the server message when saving fails', async () => {
        api.getMyReview.mockResolvedValue(null);
        api.createReview.mockRejectedValue(new ApiError('rating must be a number', 400));
        const {user, pickRating} = renderYourReview();

        await screen.findByText(MY_REVIEW_TEXTS.WRITE_TITLE);
        pickRating(2);
        await user.click(screen.getByRole('button', {name: MY_REVIEW_TEXTS.SUBMIT_CREATE}));

        expect(await screen.findByRole('alert')).toHaveTextContent('rating must be a number');
    });
});
