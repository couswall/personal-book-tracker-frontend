import {expect, vi} from 'vitest';
import {screen, within} from '@testing-library/react';
import {UserEvent} from '@testing-library/user-event';
import * as reviewsApi from '@pages/Book/components/BookReviews/bookReviews.api';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {COMMENT_TEXTS} from '@pages/Book/components/BookReviews/reviewComments.constants';
import {IReviewCommentListItem} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {
    CURRENT_USER_ID,
    makeComment,
    makePage,
    makeReview,
    renderBookReviews,
} from '@pages/Book/components/BookReviews/bookReviews.testUtils';

export const api = vi.mocked(reviewsApi);
export const me = {id: CURRENT_USER_ID, username: 'me'};
export const myComment = makeComment(2, {user: me});
export const deletedComment = {
    id: 2,
    reviewId: 1,
    userId: CURRENT_USER_ID,
    content: 'Comment 2',
    createdAt: myComment.createdAt,
    updatedAt: myComment.updatedAt,
};

export const commentsButton = (count: number) =>
    screen.getByRole('button', {name: BOOK_REVIEWS_TEXTS.COMMENTS(count)});
export const commentTexts = () =>
    screen.getAllByText(/^Comment \d+$/).map((item) => item.textContent);

export const openComments = async (
    comments: IReviewCommentListItem[],
    commentCount = comments.length,
    total = comments.length
) => {
    api.getBookReviews.mockResolvedValue(makePage([makeReview(1, {commentCount})]));
    api.getReviewComments.mockResolvedValue(makePage(comments, total));
    const view = renderBookReviews();

    await screen.findByText('Review 1');
    await view.user.click(commentsButton(commentCount));
    await screen.findByLabelText(COMMENT_TEXTS.ADD_LABEL);
    return view;
};

export const startDelete = async (user: UserEvent) => {
    const [ownItem] = screen.getAllByRole('listitem');
    await user.click(within(ownItem).getByRole('button', {name: COMMENT_TEXTS.DELETE}));
    expect(within(ownItem).getByText(COMMENT_TEXTS.DELETE_CONFIRM)).toBeInTheDocument();
    await user.click(within(ownItem).getByRole('button', {name: COMMENT_TEXTS.DELETE_CONFIRM_YES}));
};
