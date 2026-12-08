import {beforeEach, describe, expect, it, vi} from 'vitest';
import {screen, waitFor, within} from '@testing-library/react';
import {ApiError} from '@api/apiError';
import {API_ERROR_MSGS} from '@constants/errorMessages';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    COMMENT_TEXTS,
    COMMENTS_PAGE_LIMIT,
} from '@pages/Book/components/BookReviews/reviewComments.constants';
import {makeComment} from '@pages/Book/components/BookReviews/bookReviews.testUtils';
import {
    api,
    commentsButton,
    commentTexts,
    deletedComment,
    me,
    myComment,
    openComments,
    startDelete,
} from '@pages/Book/components/BookReviews/reviewComments.testUtils';

vi.mock('@pages/Book/components/BookReviews/bookReviews.api');

describe('ReviewComments', () => {
    beforeEach(() => {
        vi.resetAllMocks();
        api.getMyReview.mockResolvedValue(null);
    });

    it('loads the comments when opened and syncs the count with the server', async () => {
        await openComments([makeComment(1), makeComment(2)], 0);

        expect(commentTexts()).toEqual(['Comment 1', 'Comment 2']);
        expect(api.getReviewComments).toHaveBeenCalledWith(1, {
            page: 1,
            limit: COMMENTS_PAGE_LIMIT,
        });
        expect(commentsButton(2)).toHaveAttribute('aria-expanded', 'true');
    });

    it('adds a comment at the bottom, clears the box and updates the count', async () => {
        api.createReviewComment.mockResolvedValue(makeComment(3, {user: me}));
        const {user} = await openComments([makeComment(1), makeComment(2)]);
        const textBox = screen.getByLabelText(COMMENT_TEXTS.ADD_LABEL);

        await user.type(textBox, '  Comment 3  ');
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.POST}));

        expect(await screen.findByText('Comment 3')).toBeInTheDocument();
        expect(api.createReviewComment).toHaveBeenCalledWith(1, 'Comment 3');
        expect(commentTexts()).toEqual(['Comment 1', 'Comment 2', 'Comment 3']);
        expect(textBox).toHaveValue('');
        expect(commentsButton(3)).toBeInTheDocument();
    });

    it('shows Edit and Delete only on my own comments', async () => {
        await openComments([makeComment(1), myComment]);
        const [otherItem, ownItem] = screen.getAllByRole('listitem');

        expect(within(otherItem).queryByRole('button')).not.toBeInTheDocument();
        expect(within(ownItem).getByRole('button', {name: COMMENT_TEXTS.EDIT})).toBeVisible();
        expect(within(ownItem).getByRole('button', {name: COMMENT_TEXTS.DELETE})).toBeVisible();
    });

    it('edits my comment and marks it as edited', async () => {
        api.updateReviewComment.mockResolvedValue(
            makeComment(2, {
                user: me,
                content: 'Updated text',
                updatedAt: '2026-12-02T10:00:00.000Z',
            })
        );
        const {user} = await openComments([myComment]);

        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.EDIT}));
        const editBox = screen.getByLabelText(COMMENT_TEXTS.EDIT_LABEL);
        await user.clear(editBox);
        await user.type(editBox, 'Updated text');
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.SAVE}));

        expect(await screen.findByText('Updated text')).toBeInTheDocument();
        expect(api.updateReviewComment).toHaveBeenCalledWith(1, 2, 'Updated text');
        expect(screen.queryByText('Comment 2')).not.toBeInTheDocument();
        expect(screen.queryByLabelText(COMMENT_TEXTS.EDIT_LABEL)).not.toBeInTheDocument();
        expect(screen.getByRole('listitem')).toHaveTextContent(COMMENT_TEXTS.EDITED);
    });

    it('deletes my comment after confirming and lowers the count', async () => {
        api.deleteReviewComment.mockResolvedValue(deletedComment);
        const {user} = await openComments([myComment, makeComment(3)]);

        await startDelete(user);

        await waitFor(() => expect(screen.queryByText('Comment 2')).not.toBeInTheDocument());
        expect(api.deleteReviewComment).toHaveBeenCalledWith(1, 2);
        expect(commentTexts()).toEqual(['Comment 3']);
        expect(commentsButton(1)).toBeInTheDocument();
    });

    it('removes a comment that no longer exists without showing an error', async () => {
        api.deleteReviewComment.mockRejectedValue(
            new ApiError(API_ERROR_MSGS.COMMENT_NOT_FOUND, 404)
        );
        const {user} = await openComments([myComment, makeComment(3)]);

        await startDelete(user);

        await waitFor(() => expect(screen.queryByText('Comment 2')).not.toBeInTheDocument());
        expect(commentsButton(1)).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('removes the whole card when the review no longer exists', async () => {
        api.createReviewComment.mockRejectedValue(
            new ApiError(API_ERROR_MSGS.REVIEW_NOT_FOUND, 404)
        );
        const {user} = await openComments([makeComment(1)]);

        await user.type(screen.getByLabelText(COMMENT_TEXTS.ADD_LABEL), 'Too late');
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.POST}));

        await waitFor(() => expect(screen.queryByRole('article')).not.toBeInTheDocument());
        expect(screen.getByText(BOOK_REVIEWS_TEXTS.NO_COMMUNITY_REVIEWS)).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
});
