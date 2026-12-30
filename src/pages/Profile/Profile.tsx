import {useSelector} from 'react-redux';
import {Container, FlexContainer, TitleH1} from '@components/index';
import {AvatarPicker} from '@pages/Profile/components/AvatarPicker';
import {AvatarUpload} from '@pages/Profile/components/AvatarUpload';
import {ProfileHeader} from '@pages/Profile/components/ProfileHeader';
import {useAvatar} from '@pages/Profile/hooks/useAvatar';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {RootState} from '@store/store';

export const Profile = () => {
    const user = useSelector((state: RootState) => state.auth.user);
    const {pendingChange, error, select, upload, reset, clearError} = useAvatar();
    const isUploadError = error?.change === 'upload';
    const message = error?.message ?? null;

    return (
        <Container as="main" maxWidthVariant="lg" $padding="3rem" $lgPadding="2rem 1rem">
            <FlexContainer $flexDirection="column" $gap="1.5rem" $backgroundColor="transparent">
                <TitleH1>{PROFILE_TEXTS.TITLE}</TitleH1>
                <ProfileHeader user={user} />
                <AvatarPicker
                    user={user}
                    pendingChange={pendingChange}
                    error={isUploadError ? null : message}
                    onSelect={select}
                    onReset={reset}
                />
                <AvatarUpload
                    pendingChange={pendingChange}
                    error={isUploadError ? message : null}
                    onUpload={upload}
                    onClearError={clearError}
                />
            </FlexContainer>
        </Container>
    );
};
