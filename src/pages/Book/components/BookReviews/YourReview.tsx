import {BaseContainer, FlexContainer, LoadingSpinner, TitleH5} from '@components/index';
import * as S from '@pages/Book/components/BookReviews/bookReviews.styled';
import {MY_REVIEW_TEXTS} from '@pages/Book/components/BookReviews/bookReviews.constants';
import {useMyReview} from '@pages/Book/components/BookReviews/useMyReview';
import {ReviewForm} from '@pages/Book/components/BookReviews/ReviewForm';
import {MyReviewView} from '@pages/Book/components/BookReviews/MyReviewView';
import {IYourReviewProps} from '@pages/Book/components/BookReviews/bookReviews.components.interfaces';

export const YourReview = ({apiBookId, onReviewChanged}: IYourReviewProps) => {
    const {
        review,
        isLoading,
        isEditing,
        isSaving,
        isDeleting,
        error,
        info,
        save,
        remove,
        startEditing,
        cancelEditing,
    } = useMyReview({apiBookId, onReviewChanged});

    if (isLoading) {
        return (
            <FlexContainer as="section" $justifyContent="center">
                <LoadingSpinner $width="32px" />
            </FlexContainer>
        );
    }

    return (
        <BaseContainer as="section">
            <S.YourReviewCard>
                {review && !isEditing ? (
                    <MyReviewView
                        review={review}
                        isDeleting={isDeleting}
                        error={error}
                        onEdit={startEditing}
                        onDelete={remove}
                    />
                ) : (
                    <>
                        <TitleH5 $marginBottom="1rem">
                            {review ? MY_REVIEW_TEXTS.EDIT_TITLE : MY_REVIEW_TEXTS.WRITE_TITLE}
                        </TitleH5>
                        <ReviewForm
                            key={review?.id ?? 'new'}
                            initialReview={review}
                            isSaving={isSaving}
                            error={error}
                            info={info}
                            onSubmit={save}
                            onCancel={review ? cancelEditing : undefined}
                        />
                    </>
                )}
            </S.YourReviewCard>
        </BaseContainer>
    );
};
