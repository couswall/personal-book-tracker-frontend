import {GENERAL_ERROR_MSGS} from '@constants/errorMessages';

export const getErrorMessage = (error: unknown): string =>
    error instanceof Error ? error.message : GENERAL_ERROR_MSGS.SOMETHING_WENT_WRONG;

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
