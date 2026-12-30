import {useCallback, useEffect, useState} from 'react';
import {getReviewSummary} from '@pages/Book/components/BookReviews/bookReviews.api';
import {IReviewSummaryResource} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';
import {ReviewSummaryState} from '@pages/Book/components/BookReviews/bookReviews.interfaces';
import {getErrorMessage} from '@pages/Book/components/BookReviews/bookReviews.utils';
import {useLatestRequest} from '@pages/Book/components/BookReviews/useLatestRequest';

export const useReviewSummary = (apiBookId: string): IReviewSummaryResource => {
    const [summaryState, setSummaryState] = useState<ReviewSummaryState>({status: 'loading'});
    const {begin} = useLatestRequest();

    const refreshSummary = useCallback(async () => {
        const isCurrent = begin();
        try {
            const summary = await getReviewSummary(apiBookId);
            if (isCurrent()) setSummaryState({status: 'ready', summary});
        } catch (loadError) {
            const message = getErrorMessage(loadError);
            if (isCurrent()) setSummaryState({status: 'error', message});
        }
    }, [apiBookId, begin]);

    useEffect(() => {
        refreshSummary();
    }, [refreshSummary]);

    return {summaryState, refreshSummary};
};
