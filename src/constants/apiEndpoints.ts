import {getEnvVariables} from '@helpers/getEnvVariables';

export const apiUrl = getEnvVariables().api_url;

export const urlWeb = {
    login: 'auth/login',
    registerUser: 'auth/register',
    refreshToken: 'auth/refresh',
    logout: 'auth/logout',
    getBookById: 'book/bookById/:id',
    searchBook: 'book/search',
    getBookshelvesWithStatus: 'bookshelf/bookStatus/:apiBookId',
    addBookToBookshelf: 'bookshelfBook/addToBookshelf',
    updateBookToBookshelf: 'bookshelfBook/updateBookshelf',
    removeBookFromBookshelf: 'bookshelfBook/:bookshelfBookId',
    updateReadingProgress: 'bookshelfBook/updateReadingProgress',
    getDashboard: 'dashboard',
    createReview: 'review',
    getBookReviews: 'review/book/:apiBookId',
    getMyReview: 'review/book/:apiBookId/mine',
    getReviewSummary: 'review/book/:apiBookId/summary',
    review: 'review/:id',
    reviewLike: 'review/:id/like',
    reviewComments: 'review/:id/comments',
    reviewComment: 'review/:id/comments/:commentId',
    getMyProfile: 'user/me',
    avatar: 'user/me/avatar',
    uploadAvatar: 'user/me/avatar/upload',
};
