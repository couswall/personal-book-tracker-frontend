import {IReviewListItem} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {IReviewFormValues} from '@pages/Book/components/BookReviews/reviewForm.schema';

export interface IGlobalRatingProps {
    averageRating: number;
    reviewCount: number;
}

export interface IBookReviewsProps extends IGlobalRatingProps {
    apiBookId: string;
    onReviewsChanged: () => void;
}

export interface IUseMyReviewParams {
    apiBookId: string;
    onReviewChanged: () => void;
}

export type IYourReviewProps = IUseMyReviewParams;

export interface IReviewFormProps {
    initialReview: IReviewListItem | null;
    isSaving: boolean;
    error: string | null;
    info: string | null;
    onSubmit: (values: IReviewFormValues) => Promise<void>;
    onCancel?: () => void;
}

export interface IMyReviewViewProps {
    review: IReviewListItem;
    isDeleting: boolean;
    error: string | null;
    onEdit: () => void;
    onDelete: () => Promise<void>;
}
