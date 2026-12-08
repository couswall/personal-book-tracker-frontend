export class ApiError extends Error {
    readonly status?: number;

    constructor(message: string, status?: number) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
    }
}

export const isApiErrorWithStatus = (error: unknown, status: number): boolean =>
    error instanceof ApiError && error.status === status;

export const isApiErrorWithMessage = (error: unknown, status: number, message: string): boolean =>
    error instanceof ApiError && error.status === status && error.message === message;
