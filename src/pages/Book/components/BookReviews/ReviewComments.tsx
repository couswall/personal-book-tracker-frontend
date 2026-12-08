import {useSelector} from 'react-redux';
import {RootState} from '@store/store';
import {Button, FlexContainer, LoadingSpinner, Text} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {COMMENT_TEXTS} from '@pages/Book/components/BookReviews/reviewComments.constants';
import {useReviewComments} from '@pages/Book/components/BookReviews/useReviewComments';
import {CommentItem} from '@pages/Book/components/BookReviews/CommentItem';
import {CommentForm} from '@pages/Book/components/BookReviews/CommentForm';
import {IReviewCommentsProps} from '@pages/Book/components/BookReviews/reviewComments.interfaces';

export const ReviewComments = ({
    reviewId,
    onReviewChange,
    onReviewNotFound,
}: IReviewCommentsProps) => {
    const currentUserId = useSelector((state: RootState) => state.auth.user.id);
    const {comments, isLoading, isLoadingMore, error, hasMore, loadMore, add, edit, remove} =
        useReviewComments({reviewId, onReviewChange, onReviewNotFound});

    if (isLoading) {
        return (
            <S.CommentsPanel $flexDirection="column" $gap="1.25rem" $backgroundColor="inherit">
                <FlexContainer $justifyContent="center" $backgroundColor="inherit">
                    <LoadingSpinner $width="24px" />
                </FlexContainer>
            </S.CommentsPanel>
        );
    }

    return (
        <S.CommentsPanel $flexDirection="column" $gap="1.25rem" $backgroundColor="inherit">
            {comments.length === 0 && !error && (
                <Text size="sm" variant="muted">
                    {COMMENT_TEXTS.NO_COMMENTS}
                </Text>
            )}

            {comments.length > 0 && (
                <S.CommentList $flexDirection="column" $gap="1.25rem" $backgroundColor="inherit">
                    {comments.map((comment) => (
                        <CommentItem
                            key={comment.id}
                            comment={comment}
                            isOwn={comment.user.id === currentUserId}
                            onEdit={edit}
                            onDelete={remove}
                        />
                    ))}
                </S.CommentList>
            )}

            {error && (
                <Text variant="error" size="sm" role="alert">
                    {error}
                </Text>
            )}

            {hasMore && (
                <Button
                    variant="ghost"
                    size="sm"
                    loading={isLoadingMore}
                    loadingText={COMMENT_TEXTS.LOADING_MORE}
                    onClick={loadMore}
                >
                    {COMMENT_TEXTS.LOAD_MORE}
                </Button>
            )}

            <CommentForm
                inputId={`new-comment-${reviewId}`}
                label={COMMENT_TEXTS.ADD_LABEL}
                submitLabel={COMMENT_TEXTS.POST}
                savingLabel={COMMENT_TEXTS.POSTING}
                resetOnSuccess
                onSubmit={add}
            />
        </S.CommentsPanel>
    );
};
