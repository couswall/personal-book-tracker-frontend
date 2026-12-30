import {ChangeEvent, useRef} from 'react';
import {FlexContainer, Image, Text} from '@components/index';
import {ButtonSpinner} from '@components/Button/StyledButton';
import {AVATAR_UPLOAD} from '@constants/avatars';
import {ProfileSection} from '@pages/Profile/components/ProfileSection';
import {usePhotoPreview} from '@pages/Profile/hooks/usePhotoPreview';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {IAvatarUploadProps} from '@pages/Profile/profile.interfaces';
import {UploadButton} from '@pages/Profile/profile.styled';

export const AvatarUpload = ({
    pendingChange,
    error: uploadError,
    onUpload,
    onClearError,
}: IAvatarUploadProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const chooseRef = useRef<HTMLButtonElement>(null);
    const actionsRef = useRef<HTMLDivElement>(null);
    const {photo, error: photoError, choose, clear, rejectUnreadable} = usePhotoPreview();
    const isSaving = pendingChange !== null;
    const isUploading = pendingChange === 'upload';
    const error = photoError ?? uploadError;

    const handleFileChange = ({target}: ChangeEvent<HTMLInputElement>) => {
        const file = target.files?.[0];
        // Without this, choosing the same file again would not fire a change event.
        target.value = '';
        if (!file) return;
        onClearError();
        choose(file);
    };

    const closePreview = () => {
        // Save and Cancel are about to disappear, so keyboard focus has to go somewhere.
        if (actionsRef.current?.contains(document.activeElement)) chooseRef.current?.focus();
        clear();
    };

    const handleSave = async () => {
        if (isSaving || !photo) return;
        if (await onUpload(photo.file)) closePreview();
    };

    const handleCancel = () => {
        if (isUploading) return;
        onClearError();
        closePreview();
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
                <UploadButton
                    ref={chooseRef}
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-disabled={isUploading}
                    onClick={() => !isUploading && inputRef.current?.click()}
                >
                    {photo ? PROFILE_TEXTS.CHOOSE_ANOTHER_PHOTO : PROFILE_TEXTS.CHOOSE_PHOTO}
                </UploadButton>
                {photo && (
                    <FlexContainer ref={actionsRef} $gap="0.75rem" $backgroundColor="transparent">
                        <UploadButton
                            type="button"
                            size="sm"
                            aria-disabled={isSaving}
                            aria-busy={isUploading}
                            leftIcon={isUploading && <ButtonSpinner aria-hidden="true" />}
                            onClick={handleSave}
                        >
                            {isUploading ? PROFILE_TEXTS.UPLOADING : PROFILE_TEXTS.SAVE_PHOTO}
                        </UploadButton>
                        <UploadButton
                            type="button"
                            variant="ghost"
                            size="sm"
                            aria-disabled={isUploading}
                            onClick={handleCancel}
                        >
                            {PROFILE_TEXTS.CANCEL}
                        </UploadButton>
                    </FlexContainer>
                )}
            </FlexContainer>
        </ProfileSection>
    );
};
