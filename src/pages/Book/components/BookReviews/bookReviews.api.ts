import {urlWeb} from '@constants/apiEndpoints';
import {createPrivateClient} from '@api/httpClient';
import {IApiResponse} from '@api/api.interfaces';
import {
    ICreateReviewBody,
    ILikeStatus,
    IPage,
    IPageParams,
    IReview,
    IReviewComment,
    IReviewCommentListItem,
    IReviewListItem,
    IReviewListParams,
    IReviewSummary,
    IUpdateReviewBody,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';

const withBookId = (url: string, apiBookId: string) =>
    url.replace(':apiBookId', encodeURIComponent(apiBookId));

const withReviewId = (url: string, reviewId: number) => url.replace(':id', String(reviewId));

const commentUrl = (reviewId: number, commentId: number) =>
    withReviewId(urlWeb.reviewComment, reviewId).replace(':commentId', String(commentId));

export const createReview = async (body: ICreateReviewBody): Promise<IReviewListItem> => {
    const response = await createPrivateClient().post<IApiResponse<{review: IReviewListItem}>>(
        urlWeb.createReview,
        body
    );
    return response.data.review;
};

export const getBookReviews = async (
    apiBookId: string,
    params: IReviewListParams
): Promise<IPage<IReviewListItem>> => {
    const response = await createPrivateClient().get<
        IApiResponse<{reviews: IPage<IReviewListItem>}>,
        IReviewListParams
    >(withBookId(urlWeb.getBookReviews, apiBookId), {params});
    return response.data.reviews;
};

export const getReviewSummary = async (apiBookId: string): Promise<IReviewSummary> => {
    const response = await createPrivateClient().get<IApiResponse<{summary: IReviewSummary}>>(
        withBookId(urlWeb.getReviewSummary, apiBookId)
    );
    return response.data.summary;
};

export const getMyReview = async (apiBookId: string): Promise<IReviewListItem | null> => {
    const response = await createPrivateClient().get<
        IApiResponse<{review: IReviewListItem | null}>
    >(withBookId(urlWeb.getMyReview, apiBookId));
    return response.data.review;
};

export const updateReview = async (
    reviewId: number,
    body: IUpdateReviewBody
): Promise<IReviewListItem> => {
    const response = await createPrivateClient().patch<IApiResponse<{review: IReviewListItem}>>(
        withReviewId(urlWeb.review, reviewId),
        body
    );
    return response.data.review;
};

export const deleteReview = async (reviewId: number): Promise<IReview> => {
    const response = await createPrivateClient().delete<IApiResponse<{review: IReview}>>(
        withReviewId(urlWeb.review, reviewId)
    );
    return response.data.review;
};

export const likeReview = async (reviewId: number): Promise<ILikeStatus> => {
    const response = await createPrivateClient().post<IApiResponse<{like: ILikeStatus}>>(
        withReviewId(urlWeb.reviewLike, reviewId)
    );
    return response.data.like;
};

export const unlikeReview = async (reviewId: number): Promise<ILikeStatus> => {
    const response = await createPrivateClient().delete<IApiResponse<{like: ILikeStatus}>>(
        withReviewId(urlWeb.reviewLike, reviewId)
    );
    return response.data.like;
};

export const getReviewComments = async (
    reviewId: number,
    params: IPageParams
): Promise<IPage<IReviewCommentListItem>> => {
    const response = await createPrivateClient().get<
        IApiResponse<{comments: IPage<IReviewCommentListItem>}>,
        IPageParams
    >(withReviewId(urlWeb.reviewComments, reviewId), {params});
    return response.data.comments;
};

export const createReviewComment = async (
    reviewId: number,
    content: string
): Promise<IReviewCommentListItem> => {
    const response = await createPrivateClient().post<
        IApiResponse<{comment: IReviewCommentListItem}>
    >(withReviewId(urlWeb.reviewComments, reviewId), {content});
    return response.data.comment;
};

export const updateReviewComment = async (
    reviewId: number,
    commentId: number,
    content: string
): Promise<IReviewCommentListItem> => {
    const response = await createPrivateClient().patch<
        IApiResponse<{comment: IReviewCommentListItem}>
    >(commentUrl(reviewId, commentId), {content});
    return response.data.comment;
};

export const deleteReviewComment = async (
    reviewId: number,
    commentId: number
): Promise<IReviewComment> => {
    const response = await createPrivateClient().delete<IApiResponse<{comment: IReviewComment}>>(
        commentUrl(reviewId, commentId)
    );
    return response.data.comment;
};
