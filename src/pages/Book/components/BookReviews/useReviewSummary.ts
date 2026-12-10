import {useCallback, useEffect, useRef, useState} from 'react';
import {getReviewSummary} from '@pages/Book/components/BookReviews/bookReviews.api';
import {ReviewSummaryState} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {getErrorMessage} from '@pages/Book/components/BookReviews/bookReviews.utils';

export const useReviewSummary = (apiBookId: string) => {
    const [summaryState, setSummaryState] = useState<ReviewSummaryState>({status: 'loading'});
    const requestVersionRef = useRef(0);

    const refreshSummary = useCallback(async () => {
        requestVersionRef.current += 1;
        const requestVersion = requestVersionRef.current;
        const isCurrent = () => requestVersion === requestVersionRef.current;
        try {
            const summary = await getReviewSummary(apiBookId);
            if (isCurrent()) setSummaryState({status: 'ready', summary});
        } catch (loadError) {
            const message = getErrorMessage(loadError);
            if (isCurrent()) setSummaryState({status: 'error', message});
        }
    }, [apiBookId]);

    useEffect(() => {
        refreshSummary();
    }, [refreshSummary]);

    return {summaryState, refreshSummary};
};
