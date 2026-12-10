import {vi} from 'vitest';
import {fireEvent} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {BookReviews} from '@pages/Book/components/BookReviews/BookReviews';
import {renderWithProviders} from '@src/testUtils/renderWithProviders';
import {authSlice} from '@store/index';
import * as reviewsApi from '@pages/Book/components/BookReviews/bookReviews.api';
import {
    IPage,
    IReviewCommentListItem,
    IReviewListItem,
    IReviewSummary,
    StarRating,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';

export const API_BOOK_ID = 'OXf3o_EBrxYC';
export const CURRENT_USER_ID = 7;
const CREATED_AT = '2026-12-01T10:00:00.000Z';

export const makeReview = (
    id: number,
    overrides: Partial<IReviewListItem> = {}
): IReviewListItem => ({
    id,
    rating: 4,
    review: `Review ${id}`,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    user: {id: 100 + id, username: `reader${id}`},
    likeCount: 0,
    commentCount: 0,
    likedByMe: false,
    ...overrides,
});

export const makeReviews = (fromId: number, toId: number): IReviewListItem[] =>
    Array.from({length: toId - fromId + 1}, (_, index) => makeReview(fromId + index));

export const makeComment = (
    id: number,
    overrides: Partial<IReviewCommentListItem> = {}
): IReviewCommentListItem => ({
    id,
    content: `Comment ${id}`,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    user: {id: 200 + id, username: `commenter${id}`},
    ...overrides,
});

export const makeComments = (fromId: number, toId: number): IReviewCommentListItem[] =>
    Array.from({length: toId - fromId + 1}, (_, index) => makeComment(fromId + index));
export function makePage<T>(items: T[], total = items.length, page = 1): IPage<T> {
    return {page, limit: 10, total, items};
}

const STAR_LEVELS: StarRating[] = [5, 4, 3, 2, 1];

type StarCounts = [number, number, number, number, number];

export const makeSummary = (counts: StarCounts = [0, 0, 0, 0, 0]): IReviewSummary => {
    const breakdown = STAR_LEVELS.map((stars, index) => ({stars, count: counts[index]}));
    const total = counts.reduce((sum, count) => sum + count, 0);
    const starSum = breakdown.reduce((sum, {stars, count}) => sum + stars * count, 0);
    return {
        total,
        averageRating: total > 0 ? Math.round((starSum / total) * 10) / 10 : 0,
        breakdown,
    };
};

export const resetReviewsApiMocks = () => {
    vi.resetAllMocks();
    const api = vi.mocked(reviewsApi);
    api.getMyReview.mockResolvedValue(null);
    api.getReviewSummary.mockResolvedValue(makeSummary());
};

export const renderBookReviews = () => {
    const onReviewsChanged = vi.fn();
    const authState = authSlice.getInitialState();
    const view = renderWithProviders(
        <BookReviews apiBookId={API_BOOK_ID} onReviewsChanged={onReviewsChanged} />,
        {
            preloadedState: {
                auth: {...authState, user: {...authState.user, id: CURRENT_USER_ID}},
            },
        }
    );
    const pickRating = (rating: number) => {
        const target = view.container.querySelector(`[data-rating="${rating}"]`);
        if (!target) throw new Error(`No hit area for ${rating}`);
        fireEvent.click(target);
    };
    return {...view, user: userEvent.setup(), pickRating, onReviewsChanged};
};
