export const COMMENTS_PAGE_LIMIT = 10;

export const COMMENT_LIMITS = {
    CONTENT_MAX_LENGTH: 1000,
};

export const COMMENT_TEXTS = {
    ADD_LABEL: 'Add a comment',
    EDIT_LABEL: 'Edit your comment',
    PLACEHOLDER: 'Write a comment...',
    POST: 'Post comment',
    POSTING: 'Posting...',
    SAVE: 'Save',
    SAVING: 'Saving...',
    CANCEL: 'Cancel',
    EDIT: 'Edit',
    DELETE: 'Delete',
    DELETE_CONFIRM: 'Delete this comment?',
    DELETE_CONFIRM_YES: 'Yes, delete',
    DELETING: 'Deleting...',
    EDITED: '(edited)',
    NO_COMMENTS: 'No comments yet. Start the conversation!',
    LOAD_MORE: 'Load more comments',
    LOADING_MORE: 'Loading...',
    CHAR_COUNT: (count: number, max: number) => `${count}/${max}`,
};

export const COMMENT_FORM_ERRORS = {
    REQUIRED: 'Write a comment before posting',
    BLANK: 'Your comment cannot contain only blank spaces',
    MAX_LENGTH: `Your comment can have at most ${COMMENT_LIMITS.CONTENT_MAX_LENGTH} characters`,
};
