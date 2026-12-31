import {GENERAL_ERROR_MSGS} from '@constants/errorMessages';

export const getErrorMessage = (error: unknown): string =>
    error instanceof Error ? error.message : GENERAL_ERROR_MSGS.SOMETHING_WENT_WRONG;
