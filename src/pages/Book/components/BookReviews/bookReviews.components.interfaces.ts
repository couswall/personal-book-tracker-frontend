import {UseFormRegisterReturn} from 'react-hook-form';
import {
    IReviewListFilters,
    IReviewListItem,
    IReviewSummary,
    IReviewUpdateHandlers,
    ReviewSort,
    ReviewSummaryState,
    StarRating,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {IReviewFormValues} from '@pages/Book/components/BookReviews/reviewForm.schema';

export interface IReviewFilters extends IReviewListFilters {
    setSort: (sort: ReviewSort) => void;
    toggleRating: (stars: StarRating) => void;
    clearRating: () => void;
}

export interface IReviewSummaryResource {
    summaryState: ReviewSummaryState;
    refreshSummary: () => Promise<void>;
}

interface IRatingFilterProps {
    selectedRating?: StarRating;
    onToggleRating: (stars: StarRating) => void;
}

export interface IRatingBreakdownProps extends IRatingFilterProps {
    summary: IReviewSummary;
}

export type IRatingSummaryProps = IRatingBreakdownProps;

export interface IGlobalRatingProps extends IRatingFilterProps {
    summaryState: ReviewSummaryState;
}

export interface IBookReviewsProps {
    apiBookId: string;
    summary: IReviewSummaryResource;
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

export interface ICommunityReviewsHeaderProps {
    filters: IReviewFilters;
}

export interface ICommunityReviewsProps
    extends IReviewUpdateHandlers,
        ICommunityReviewsHeaderProps {
    reviews: IReviewListItem[];
    isInitialLoad: boolean;
    isRefreshing: boolean;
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
