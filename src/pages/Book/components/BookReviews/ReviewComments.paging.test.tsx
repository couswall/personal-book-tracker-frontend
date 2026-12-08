import {beforeEach, describe, expect, it, vi} from 'vitest';
import {screen, waitFor} from '@testing-library/react';
import {
    COMMENT_TEXTS,
    COMMENTS_PAGE_LIMIT,
} from '@pages/Book/components/BookReviews/reviewComments.constants';
import {
    makeComment,
    makeComments,
    makePage,
} from '@pages/Book/components/BookReviews/bookReviews.testUtils';
import {
    api,
    commentsButton,
    commentTexts,
    deletedComment,
    me,
    openComments,
    startDelete,
} from '@pages/Book/components/BookReviews/reviewComments.testUtils';

vi.mock('@pages/Book/components/BookReviews/bookReviews.api');

describe('ReviewComments paging', {timeout: 15000}, () => {
    beforeEach(() => {
        vi.resetAllMocks();
        api.getMyReview.mockResolvedValue(null);
    });

    it('loads more comments from the right page after a delete', async () => {
        api.deleteReviewComment.mockResolvedValue({...deletedComment, id: 1});
        const {user} = await openComments(
            [makeComment(1, {user: me}), ...makeComments(2, 10)],
            12,
            12
        );

        await startDelete(user);
        await waitFor(() => expect(screen.queryByText('Comment 1')).not.toBeInTheDocument());

        api.getReviewComments.mockResolvedValueOnce(makePage(makeComments(2, 11), 11));
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.LOAD_MORE}));

        expect(await screen.findByText('Comment 11')).toBeInTheDocument();
        expect(api.getReviewComments).toHaveBeenLastCalledWith(1, {
            page: 1,
            limit: COMMENTS_PAGE_LIMIT,
        });
        expect(screen.getAllByRole('listitem')).toHaveLength(10);

        api.getReviewComments.mockResolvedValueOnce(makePage(makeComments(12, 12), 11, 2));
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.LOAD_MORE}));

        expect(await screen.findByText('Comment 12')).toBeInTheDocument();
        expect(api.getReviewComments).toHaveBeenLastCalledWith(1, {
            page: 2,
            limit: COMMENTS_PAGE_LIMIT,
        });
        expect(commentTexts()).toEqual(makeComments(2, 12).map((comment) => comment.content));
        expect(commentsButton(11)).toBeInTheDocument();
        expect(
            screen.queryByRole('button', {name: COMMENT_TEXTS.LOAD_MORE})
        ).not.toBeInTheDocument();
    });

    it('does not skip older comments after I delete one and add one', async () => {
        api.deleteReviewComment.mockResolvedValue({...deletedComment, id: 1});
        api.createReviewComment.mockResolvedValue(makeComment(21, {user: me}));
        const {user} = await openComments(
            [makeComment(1, {user: me}), ...makeComments(2, 10)],
            20,
            20
        );

        await startDelete(user);
        await waitFor(() => expect(screen.queryByText('Comment 1')).not.toBeInTheDocument());
        await user.type(screen.getByLabelText(COMMENT_TEXTS.ADD_LABEL), 'Comment 21');
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.POST}));
        expect(await screen.findByText('Comment 21')).toBeInTheDocument();

        api.getReviewComments.mockResolvedValueOnce(makePage(makeComments(2, 11), 20));
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.LOAD_MORE}));

        expect(await screen.findByText('Comment 11')).toBeInTheDocument();
        expect(api.getReviewComments).toHaveBeenLastCalledWith(1, {
            page: 1,
            limit: COMMENTS_PAGE_LIMIT,
        });

        api.getReviewComments.mockResolvedValueOnce(
            makePage([...makeComments(12, 20), makeComment(21, {user: me})], 20, 2)
        );
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.LOAD_MORE}));

        expect(await screen.findByText('Comment 20')).toBeInTheDocument();
        expect(api.getReviewComments).toHaveBeenLastCalledWith(1, {
            page: 2,
            limit: COMMENTS_PAGE_LIMIT,
        });
        expect(commentTexts()).toEqual(makeComments(2, 21).map((comment) => comment.content));
        expect(
            screen.queryByRole('button', {name: COMMENT_TEXTS.LOAD_MORE})
        ).not.toBeInTheDocument();
    });
});
