import {
    IReviewCommentListItem,
    IReviewUpdateHandlers,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';

export interface IUseReviewCommentsParams extends IReviewUpdateHandlers {
    reviewId: number;
}

export type IReviewCommentsProps = IUseReviewCommentsParams;

export interface ICommentFormProps {
    inputId: string;
    label: string;
    submitLabel: string;
    savingLabel: string;
    initialContent?: string;
    resetOnSuccess?: boolean;
    onSubmit: (content: string) => Promise<string | null>;
    onCancel?: () => void;
}

export interface ICommentItemProps {
    comment: IReviewCommentListItem;
    isOwn: boolean;
    onEdit: (commentId: number, content: string) => Promise<string | null>;
    onDelete: (commentId: number) => Promise<string | null>;
}
