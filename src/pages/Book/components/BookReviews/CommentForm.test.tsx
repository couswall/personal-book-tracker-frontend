import {beforeEach, describe, expect, it, vi} from 'vitest';
import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {CommentForm} from '@pages/Book/components/BookReviews/CommentForm';
import {renderWithProviders} from '@src/testUtils/renderWithProviders';
import {
    COMMENT_FORM_ERRORS,
    COMMENT_LIMITS,
    COMMENT_TEXTS,
} from '@pages/Book/components/BookReviews/reviewComments.constants';

const onSubmit = vi.fn();

const renderCommentForm = () => {
    renderWithProviders(
        <CommentForm
            inputId="new-comment"
            label={COMMENT_TEXTS.ADD_LABEL}
            submitLabel={COMMENT_TEXTS.POST}
            savingLabel={COMMENT_TEXTS.POSTING}
            onSubmit={onSubmit}
        />
    );
    const user = userEvent.setup();
    const submitWith = async (text: string) => {
        const textBox = screen.getByLabelText(COMMENT_TEXTS.ADD_LABEL);
        await user.click(textBox);
        if (text) await user.paste(text);
        await user.click(screen.getByRole('button', {name: COMMENT_TEXTS.POST}));
    };
    return {submitWith};
};

describe('CommentForm validation', () => {
    beforeEach(() => {
        vi.resetAllMocks();
        onSubmit.mockResolvedValue(null);
    });

    it('asks for text when the comment is empty', async () => {
        const {submitWith} = renderCommentForm();

        await submitWith('');

        expect(await screen.findByText(COMMENT_FORM_ERRORS.REQUIRED)).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('rejects a comment with only spaces', async () => {
        const {submitWith} = renderCommentForm();

        await submitWith('    ');

        expect(await screen.findByText(COMMENT_FORM_ERRORS.BLANK)).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('rejects a comment over the character limit', async () => {
        const {submitWith} = renderCommentForm();

        await submitWith('a'.repeat(COMMENT_LIMITS.CONTENT_MAX_LENGTH + 1));

        expect(await screen.findByText(COMMENT_FORM_ERRORS.MAX_LENGTH)).toBeInTheDocument();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('accepts a comment of exactly the limit', async () => {
        const {submitWith} = renderCommentForm();
        const longest = 'a'.repeat(COMMENT_LIMITS.CONTENT_MAX_LENGTH);

        await submitWith(longest);

        expect(onSubmit).toHaveBeenCalledWith(longest);
        expect(screen.queryByText(COMMENT_FORM_ERRORS.MAX_LENGTH)).not.toBeInTheDocument();
    });

    it('ignores surrounding spaces when checking the limit', async () => {
        const {submitWith} = renderCommentForm();
        const longest = 'a'.repeat(COMMENT_LIMITS.CONTENT_MAX_LENGTH);

        await submitWith(`  ${longest}  `);

        expect(onSubmit).toHaveBeenCalledWith(longest);
        expect(screen.queryByText(COMMENT_FORM_ERRORS.MAX_LENGTH)).not.toBeInTheDocument();
    });
});
