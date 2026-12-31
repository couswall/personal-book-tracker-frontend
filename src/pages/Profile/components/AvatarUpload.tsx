import {ChangeEvent, useRef} from 'react';
import {Button, FlexContainer, Image, Text} from '@components/index';
import {AVATAR_UPLOAD} from '@constants/avatars';
import {getErrorMessage} from '@helpers/getErrorMessage';
import {ProfileSection} from '@pages/Profile/components/ProfileSection';
import {usePhotoPreview} from '@pages/Profile/hooks/usePhotoPreview';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {IAvatarUploadProps} from '@pages/Profile/profile.interfaces';

export const AvatarUpload = ({pendingChange, onUpload}: IAvatarUploadProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const chooseRef = useRef<HTMLButtonElement>(null);
    const actionsRef = useRef<HTMLDivElement>(null);
    const {photo, error, setError, choose, clear, rejectUnreadable} = usePhotoPreview();
    const isSaving = pendingChange !== null;
    const isUploading = pendingChange === 'upload';

    const handleFileChange = ({target}: ChangeEvent<HTMLInputElement>) => {
        const file = target.files?.[0];
        // Without this, choosing the same file again would not fire a change event.
        target.value = '';
        if (file) choose(file);
    };

    const closePreview = () => {
        // Save and Cancel are about to disappear, so keyboard focus has to go somewhere.
        if (actionsRef.current?.contains(document.activeElement)) chooseRef.current?.focus();
        clear();
    };

    const handleSave = async () => {
        if (!photo) return;
        setError(null);
        try {
            await onUpload(photo.file);
            closePreview();
        } catch (uploadError) {
            setError(getErrorMessage(uploadError));
        }
    };

    return (
        <ProfileSection
            title={PROFILE_TEXTS.UPLOAD_TITLE}
            description={PROFILE_TEXTS.UPLOAD_DESCRIPTION}
        >
            <input
                ref={inputRef}
                type="file"
                hidden
                aria-label={PROFILE_TEXTS.UPLOAD_TITLE}
                accept={AVATAR_UPLOAD.ACCEPTED_TYPES.join(',')}
                onChange={handleFileChange}
            />
            {photo && (
                <Image
                    src={photo.url}
                    alt={PROFILE_TEXTS.PREVIEW_ALT}
                    $width="120px"
                    $height="120px"
                    $borderRadius="50%"
                    $objectFit="cover"
                    onError={rejectUnreadable}
                />
            )}
            {error && (
                <Text variant="error" size="sm" role="alert">
                    {error}
                </Text>
            )}
            <FlexContainer $gap="0.75rem" $flexWrap="wrap" $backgroundColor="transparent">
                <Button
                    ref={chooseRef}
                    type="button"
                    variant="outline"
                    size="sm"
                    $disabledBackGC="transparent"
                    aria-disabled={isUploading}
                    onClick={() => inputRef.current?.click()}
                >
                    {photo ? PROFILE_TEXTS.CHOOSE_ANOTHER_PHOTO : PROFILE_TEXTS.CHOOSE_PHOTO}
                </Button>
                {photo && (
                    <FlexContainer ref={actionsRef} $gap="0.75rem" $backgroundColor="transparent">
                        <Button
                            type="button"
                            size="sm"
                            aria-disabled={isSaving}
                            loading={isUploading}
                            loadingText={PROFILE_TEXTS.UPLOADING}
                            onClick={handleSave}
                        >
                            {PROFILE_TEXTS.SAVE_PHOTO}
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            $disabledBackGC="transparent"
                            aria-disabled={isUploading}
                            onClick={closePreview}
                        >
                            {PROFILE_TEXTS.CANCEL}
                        </Button>
                    </FlexContainer>
                )}
            </FlexContainer>
        </ProfileSection>
    );
};
