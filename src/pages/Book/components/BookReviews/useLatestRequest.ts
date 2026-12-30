import {useCallback, useRef} from 'react';

/**
 * Drops answers that arrive after a newer request has started.
 * `begin()` starts a new generation and makes every older request stale.
 * `join()` belongs to the current generation without ending it (e.g. "load more").
 * Both return `isCurrent()`, to check before applying an answer.
 */
export const useLatestRequest = () => {
    const generationRef = useRef(0);

    const join = useCallback(() => {
        const generation = generationRef.current;
        return () => generation === generationRef.current;
    }, []);

    const begin = useCallback(() => {
        generationRef.current += 1;
        return join();
    }, [join]);

    return {begin, join};
};
