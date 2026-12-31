import {describe, expect, it} from 'vitest';
import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Route, Routes} from 'react-router';
import {http, HttpResponse} from 'msw';
import {Book} from '@pages/Book/Book';
import {privateRoutes} from '@routes/routes';
import {AuthStatus} from '@store/auth/interfaces';
import {renderWithProviders} from '@src/testUtils/renderWithProviders';
import {server} from '@src/testUtils/mswServer';
import {IBookshelfWithStatus} from '@pages/Book/book.interfaces';
import {IBook} from '@store/books/getBookById/interfaces';
import {apiUrl, urlWeb} from '@constants/apiEndpoints';
import {BOOK_TEXTS} from '@pages/Book/book.constants';
import {BOOK_TOP_SECTION_TEXTS} from '@pages/Book/components/BookTopSection/bookTopSection.constants';
import {NOT_FOUND_TITLE} from '@pages/Book/components/book.components.constants';
import {BOOK_REVIEWS_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';

const userId = 7;
const bookId = '1';
const bookDescription = 'A desert planet.';

const book: IBook = {
    id: 1,
    apiBookId: 'dune-1965',
    title: 'Dune',
    authors: ['Frank Herbert'],
    description: bookDescription,
    publishedDate: '1965-08-01T00:00:00.000Z',
    coverImageUrl: null,
    categories: ['Sci-Fi'],
    pageCount: 412,
    averageRating: 4.8,
    reviewCount: 900,
    subtitle: null,
    deletedAt: null,
};

const mockGetBookById = (status: number, data: IBook | null = book) =>
    server.use(
        http.get(`${apiUrl}${urlWeb.getBookById.replace(':id', bookId)}`, () =>
            HttpResponse.json({success: status < 400, message: '', data}, {status})
        )
    );

const mockGetReviewSummary = (total: number, averageRating: number) =>
    server.use(
        http.get(`${apiUrl}${urlWeb.getReviewSummary.replace(':apiBookId', bookId)}`, () =>
            HttpResponse.json({
                success: true,
                message: '',
                data: {summary: {total, averageRating, breakdown: []}},
            })
        )
    );

const mockGetBookshelvesWithStatus = (bookshelves: IBookshelfWithStatus[]) =>
    server.use(
        http.get(`${apiUrl}${urlWeb.getBookshelvesWithStatus.replace(':apiBookId', bookId)}`, () =>
            HttpResponse.json({success: true, message: '', data: {bookshelves, reads: []}})
        )
    );

const renderBookPage = () =>
    renderWithProviders(
        <Routes>
            <Route path={privateRoutes.book} element={<Book />} />
        </Routes>,
        {
            route: `/book/${bookId}`,
            preloadedState: {
                auth: {
                    status: AuthStatus.Authenticated,
                    token: 'tok',
                    user: {
                        id: userId,
                        fullName: 'Jane Doe',
                        username: 'jane',
                        email: 'jane@test.com',
                        avatarKey: null,
                        avatarUrl: null,
                    },
                    loadings: {
                        loginLoading: false,
                        registerUserLoading: false,
                        refreshTokenLoading: false,
                    },
                    errors: {},
                },
            },
        }
    );

describe('Book', () => {
    it('shows the book details once loaded', async () => {
        mockGetBookById(200);
        mockGetBookshelvesWithStatus([]);

        renderBookPage();

        expect(
            await screen.findByRole('heading', {name: 'Dune'}, {timeout: 10000})
        ).toBeInTheDocument();
        expect(screen.getByText(bookDescription)).toBeInTheDocument();
        expect(
            screen.getByRole('button', {name: BOOK_TOP_SECTION_TEXTS.ADD_TO_BOOKSHELF})
        ).toBeInTheDocument();
    }, 15000);

    it('shows the rating summary', async () => {
        mockGetBookById(200);
        mockGetReviewSummary(900, 4.8);
        mockGetBookshelvesWithStatus([]);

        renderBookPage();

        expect(
            await screen.findByText(BOOK_REVIEWS_TEXTS.TOTAL_REVIEWS(900), {}, {timeout: 10000})
        ).toBeInTheDocument();
        expect(screen.getAllByText('4.8')).toHaveLength(2);
    }, 15000);

    it('shows the live average at the top once the summary arrives', async () => {
        mockGetBookById(200, {...book, averageRating: 4.8});
        mockGetReviewSummary(901, 4.2);
        mockGetBookshelvesWithStatus([]);

        renderBookPage();

        expect(
            await screen.findByText(BOOK_REVIEWS_TEXTS.TOTAL_REVIEWS(901), {}, {timeout: 10000})
        ).toBeInTheDocument();
        expect(screen.getAllByText('4.2')).toHaveLength(2);
        expect(screen.queryByText('4.8')).not.toBeInTheDocument();
    }, 15000);

    it('shows "No reviews yet" when the book has no reviews', async () => {
        mockGetBookById(200, {...book, averageRating: 0, reviewCount: 0});
        mockGetReviewSummary(0, 0);
        mockGetBookshelvesWithStatus([]);

        renderBookPage();

        expect(
            await screen.findByText(BOOK_REVIEWS_TEXTS.NO_REVIEWS_YET, {}, {timeout: 10000})
        ).toBeInTheDocument();
    }, 15000);

    it('shows the not-found page when the book request fails', async () => {
        mockGetBookById(404, null);
        mockGetBookshelvesWithStatus([]);

        renderBookPage();

        expect(await screen.findByText(NOT_FOUND_TITLE, {}, {timeout: 10000})).toBeInTheDocument();
    }, 15000);

    it('toggles the description between "Show more" and "Show less"', async () => {
        mockGetBookById(200);
        mockGetBookshelvesWithStatus([]);

        renderBookPage();
        const user = userEvent.setup();
        await screen.findByRole('heading', {name: 'Dune'}, {timeout: 10000});

        const toggleButton = screen.getByText(BOOK_TEXTS.SHOW_MORE);
        await user.click(toggleButton);

        expect(screen.getByText(BOOK_TEXTS.SHOW_LESS)).toBeInTheDocument();
    }, 15000);
});
