export interface IReviewAuthor {
    id: number;
    username: string;
}

export interface IReview {
    id: number;
    bookId: number;
    userId: number;
    rating: number;
    review: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface IReviewListItem {
    id: number;
    rating: number;
    review: string | null;
    createdAt: string;
    updatedAt: string;
    user: IReviewAuthor;
    likeCount: number;
    commentCount: number;
    likedByMe: boolean;
}

export interface ILikeStatus {
    likeCount: number;
    likedByMe: boolean;
}

export interface IReviewComment {
    id: number;
    reviewId: number;
    userId: number;
    content: string;
    createdAt: string;
    updatedAt: string;
}

export interface IReviewCommentListItem {
    id: number;
    content: string;
    createdAt: string;
    updatedAt: string;
    user: IReviewAuthor;
}

export interface IPage<T> {
    page: number;
    limit: number;
    total: number;
    items: T[];
}

export interface IPageParams {
    page: number;
    limit: number;
}

export type ReviewSort = 'newest' | 'oldest' | 'most_liked';

export type StarRating = 1 | 2 | 3 | 4 | 5;

export interface IReviewListFilters {
    rating?: StarRating;
    sort: ReviewSort;
}

export type IReviewListParams = IPageParams & IReviewListFilters;

export interface IReviewFilters extends IReviewListFilters {
    setSort: (sort: ReviewSort) => void;
    toggleRating: (stars: StarRating) => void;
    clearRating: () => void;
}

export interface IRatingBreakdownItem {
    stars: StarRating;
    count: number;
}

export interface IReviewSummary {
    total: number;
    averageRating: number;
    breakdown: IRatingBreakdownItem[];
}

export type ReviewSummaryState =
    | {status: 'loading'}
    | {status: 'error'; message: string}
    | {status: 'ready'; summary: IReviewSummary};

export interface ICreateReviewBody {
    apiBookId: string;
    rating: number;
    review?: string | null;
}

export interface IUpdateReviewBody {
    rating?: number;
    review?: string | null;
}

export type IReviewChanges =
    | Partial<IReviewListItem>
    | ((review: IReviewListItem) => Partial<IReviewListItem>);

export interface IReviewUpdateHandlers {
    onReviewChange: (reviewId: number, changes: IReviewChanges) => void;
    onReviewNotFound: (reviewId: number) => void;
}
