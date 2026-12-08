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
