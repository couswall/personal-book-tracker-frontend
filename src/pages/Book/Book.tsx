import {useParams} from 'react-router';
import {NoBookFound} from '@pages/Book/components/index';
import {BookPage} from '@pages/Book/components/BookPage';

// Keyed by id so that opening another book starts every piece of page state from scratch.
export const Book = () => {
    const {id} = useParams();
    if (!id) return <NoBookFound />;
    return <BookPage key={id} id={id} />;
};
