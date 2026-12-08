import {useState} from 'react';
import {Button, FlexContainer, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {COMMENT_TEXTS} from '@pages/Book/components/BookReviews/reviewComments.constants';
import {
    formatReviewDate,
    getInitials,
    isEdited,
} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {CommentForm} from '@pages/Book/components/BookReviews/CommentForm';
import {ICommentItemProps} from '@pages/Book/components/BookReviews/reviewComments.interfaces';

export const CommentItem = ({comment, isOwn, onEdit, onDelete}: ICommentItemProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const edited = isEdited(comment.createdAt, comment.updatedAt);

    const handleEdit = async (content: string) => {
        const editError = await onEdit(comment.id, content);
        if (!editError) setIsEditing(false);
        return editError;
    };

    const handleDelete = async () => {
        setIsDeleting(true);
        setError(null);
        const deleteError = await onDelete(comment.id);
        if (deleteError) {
            setError(deleteError);
            setIsDeleting(false);
        }
    };

    const startEditing = () => {
        setError(null);
        setIsEditing(true);
    };

    return (
        <S.CommentListItem>
            <S.CommentAvatar aria-hidden="true">
                {getInitials(comment.user.username)}
            </S.CommentAvatar>
            <S.CommentBody>
                <FlexContainer
                    $alignItems="baseline"
                    $flexWrap="wrap"
                    $gap="0.5rem"
                    $backgroundColor="inherit"
                >
                    <Text size="sm" weight="bold">
                        {comment.user.username}
                    </Text>
                    <S.ReviewDateText>
                        {formatReviewDate(comment.createdAt)}
                        {edited && ` ${COMMENT_TEXTS.EDITED}`}
                    </S.ReviewDateText>
                </FlexContainer>

                {isEditing ? (
                    <CommentForm
                        inputId={`edit-comment-${comment.id}`}
                        label={COMMENT_TEXTS.EDIT_LABEL}
                        submitLabel={COMMENT_TEXTS.SAVE}
                        savingLabel={COMMENT_TEXTS.SAVING}
                        initialContent={comment.content}
                        onSubmit={handleEdit}
                        onCancel={() => setIsEditing(false)}
                    />
                ) : (
                    <Text size="sm" $whiteSpace="pre-line" $marginTop="0.25rem">
                        {comment.content}
                    </Text>
                )}

                {error && (
                    <Text variant="error" size="sm" role="alert" $marginTop="0.5rem">
                        {error}
                    </Text>
                )}

                {isOwn && !isEditing && (
                    <FlexContainer
                        $alignItems="center"
                        $flexWrap="wrap"
                        $gap="0.75rem"
                        $marginTop="0.5rem"
                        $backgroundColor="inherit"
                    >
                        {isConfirmingDelete ? (
                            <>
                                <Text size="sm">{COMMENT_TEXTS.DELETE_CONFIRM}</Text>
                                <Button
                                    variant="danger"
                                    size="sm"
                                    loading={isDeleting}
                                    loadingText={COMMENT_TEXTS.DELETING}
                                    onClick={handleDelete}
                                >
                                    {COMMENT_TEXTS.DELETE_CONFIRM_YES}
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    disabled={isDeleting}
                                    onClick={() => setIsConfirmingDelete(false)}
                                >
                                    {COMMENT_TEXTS.CANCEL}
                                </Button>
                            </>
                        ) : (
                            <>
                                <S.ReviewActionBtn onClick={startEditing}>
                                    {COMMENT_TEXTS.EDIT}
                                </S.ReviewActionBtn>
                                <S.ReviewActionBtn
                                    $danger
                                    onClick={() => setIsConfirmingDelete(true)}
                                >
                                    {COMMENT_TEXTS.DELETE}
                                </S.ReviewActionBtn>
                            </>
                        )}
                    </FlexContainer>
                )}
            </S.CommentBody>
        </S.CommentListItem>
    );
};
