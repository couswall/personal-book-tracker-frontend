import {UseFormRegisterReturn} from 'react-hook-form';
import {
    IReviewFilters,
    IReviewListItem,
    IReviewSummary,
    IReviewUpdateHandlers,
    ReviewSort,
    ReviewSummaryState,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {IReviewFormValues} from '@pages/Book/components/BookReviews/reviewForm.schema';

interface IWithFilters {
    filters: IReviewFilters;
}

export interface IRatingBreakdownProps extends IWithFilters {
    summary: IReviewSummary;
}

export type IRatingSummaryProps = IRatingBreakdownProps;

export interface IGlobalRatingProps extends IWithFilters {
    summaryState: ReviewSummaryState;
}

export interface IBookReviewsProps {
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

export interface IUseReviewLikeParams extends IReviewUpdateHandlers {
    review: IReviewListItem;
}

export type IReviewCardProps = IUseReviewLikeParams;

export interface IReviewsSortByProps {
    sort: ReviewSort;
    onSortChange: (sort: ReviewSort) => void;
}

export type ICommunityReviewsHeaderProps = IWithFilters;

export interface ICommunityReviewsProps extends IReviewUpdateHandlers, IWithFilters {
    reviews: IReviewListItem[];
    isLoading: boolean;
    isLoadingMore: boolean;
    error: string | null;
    hasMore: boolean;
    onLoadMore: () => void;
}

export interface IReviewTextFieldProps {
    id: string;
    label: string;
    rows: number;
    placeholder: string;
    disabled: boolean;
    errorMessage?: string;
    charCountText: string;
    registration: UseFormRegisterReturn;
}
