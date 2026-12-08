import {useCallback, useRef, useState} from 'react';

export const useLoadMore = () => {
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const inFlightRef = useRef(false);

    const runLoadMore = useCallback(async (load: () => Promise<void>) => {
        if (inFlightRef.current) return;
        inFlightRef.current = true;
        setIsLoadingMore(true);
        try {
            await load();
        } finally {
            inFlightRef.current = false;
            setIsLoadingMore(false);
        }
    }, []);

    return {isLoadingMore, runLoadMore};
};
