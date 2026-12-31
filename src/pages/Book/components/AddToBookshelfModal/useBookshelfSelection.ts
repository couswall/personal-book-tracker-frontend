import {useState} from 'react';
import {IBookshelfWithStatus} from '@pages/Book/book.interfaces';
import {useBookshelfActions} from '@pages/Book/components/AddToBookshelfModal/useBookshelfActions';
import {IUseBookshelfSelectionParams} from '@pages/Book/components/AddToBookshelfModal/addToBookshelfModal.interfaces';
import {getRemovalWarning} from '@pages/Book/components/AddToBookshelfModal/addToBookshelfModal.utils';

export const useBookshelfSelection = ({
    bookshelves,
    reads,
    bookId,
    onRefresh,
    onCloseModal,
}: IUseBookshelfSelectionParams) => {
    const {isLoading, alert, add, update, remove} = useBookshelfActions({bookId, onRefresh});
    const [targetShelfId, setTargetShelfId] = useState<number | null>(null);
    // An id, not a boolean, so the dialog closes on its own if the book leaves the shelf another way.
    const [removeTargetId, setRemoveTargetId] = useState<number | null>(null);

    const currentShelf = bookshelves.find((shelf) => shelf.isSelected);
    const isConfirmingRemove =
        removeTargetId !== null && currentShelf?.bookshelfBookId === removeTargetId;
    const isMoveMode = Boolean(currentShelf);
    const removalWarning = getRemovalWarning(reads);

    const handleSelectBookshelf = async (shelf: IBookshelfWithStatus) => {
        if (isLoading || shelf.isSelected) return;
        setTargetShelfId(shelf.id);
        if (currentShelf?.bookshelfBookId) {
            await update(currentShelf.bookshelfBookId, shelf);
        } else {
            await add(shelf);
        }
        setTargetShelfId(null);
    };

    const handleDeleteFromBookshelf = async () => {
        if (isLoading || !currentShelf?.bookshelfBookId) return;
        const removed = await remove(currentShelf.bookshelfBookId, currentShelf.name);
        if (removed) setRemoveTargetId(null);
    };

    const handleRequestRemove = () => setRemoveTargetId(currentShelf?.bookshelfBookId ?? null);

    const cancelRemove = () => setRemoveTargetId(null);

    const handleCloseModal = () => {
        setRemoveTargetId(null);
        onCloseModal();
    };

    const isTarget = (shelf: IBookshelfWithStatus) => shelf.id === targetShelfId;

    return {
        isLoading,
        alert,
        currentShelf,
        isMoveMode,
        removalWarning,
        isConfirmingRemove,
        handleSelectBookshelf,
        handleDeleteFromBookshelf,
        handleRequestRemove,
        cancelRemove,
        handleCloseModal,
        isTarget,
    };
};
