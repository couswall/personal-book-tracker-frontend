import {isApiErrorWithMessage, isApiErrorWithStatus} from '@api/apiError';
import {API_ERROR_MSGS, GENERAL_ERROR_MSGS} from '@constants/errorMessages';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {
    ReviewSummaryState,
    StarRating,
} from '@pages/Book/components/BookReviews/bookReviews.interfaces';

export const getErrorMessage = (error: unknown): string =>
    error instanceof Error ? error.message : GENERAL_ERROR_MSGS.SOMETHING_WENT_WRONG;

export const isNotFoundError = (error: unknown): boolean => isApiErrorWithStatus(error, 404);

export const isAlreadyReviewedError = (error: unknown): boolean =>
    isApiErrorWithMessage(error, 400, API_ERROR_MSGS.ALREADY_REVIEWED);

export const isCommentNotFoundError = (error: unknown): boolean =>
    isApiErrorWithMessage(error, 404, API_ERROR_MSGS.COMMENT_NOT_FOUND);

export const formatReviewDate = (isoDate: string): string =>
    new Date(isoDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

export const getInitials = (username: string): string => username.slice(0, 2).toUpperCase();

export const toReviewText = (text: string | undefined): string | null => {
    const trimmed = text?.trim() ?? '';
    return trimmed.length > 0 ? trimmed : null;
};

export const isEdited = (createdAt: string, updatedAt: string): boolean =>
    new Date(updatedAt).getTime() > new Date(createdAt).getTime();

export const appendUniqueById = <T extends {id: number}>(current: T[], incoming: T[]): T[] => {
    const knownIds = new Set(current.map((item) => item.id));
    return [...current, ...incoming.filter((item) => !knownIds.has(item.id))];
};

export const byOldestFirst = <T extends {id: number; createdAt: string}>(a: T, b: T): number =>
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() || a.id - b.id;

export const getBarPercentage = (count: number, total: number): number =>
    total > 0 ? (count / total) * 100 : 0;

export const getEmptyReviewsText = (rating: StarRating | undefined): string =>
    rating === undefined
        ? BOOK_REVIEWS_TEXTS.NO_COMMUNITY_REVIEWS
        : BOOK_REVIEWS_TEXTS.NO_FILTERED_REVIEWS(rating);

/** The live summary's average once it has loaded; until then, the one the book came with. */
export const getAverageRating = (summaryState: ReviewSummaryState, bookAverage: number): number =>
    summaryState.status === 'ready' ? summaryState.summary.averageRating : bookAverage;

export const getNextPage = (loadedCount: number, pageLimit: number): number =>
    Math.floor(loadedCount / pageLimit) + 1;
