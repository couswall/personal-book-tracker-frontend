import {useState} from 'react';
import {Button, FlexContainer, GridContainer, Text} from '@components/index';
import {AVATAR_KEYS} from '@constants/avatars';
import {getErrorMessage} from '@helpers/getErrorMessage';
import {AvatarOption} from '@pages/Profile/components/AvatarOption';
import {ProfileSection} from '@pages/Profile/components/ProfileSection';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {IAvatarPickerProps} from '@pages/Profile/profile.interfaces';

export const AvatarPicker = ({user, pendingChange, onSelect, onReset}: IAvatarPickerProps) => {
    const [error, setError] = useState<string | null>(null);
    const isSaving = pendingChange !== null;
    const isDefault = !user.avatarKey && !user.avatarUrl;

    const save = async (request: () => Promise<void>) => {
        setError(null);
        try {
            await request();
        } catch (saveError) {
            setError(getErrorMessage(saveError));
        }
    };

    return (
        <ProfileSection
            title={PROFILE_TEXTS.PICKER_TITLE}
            description={PROFILE_TEXTS.PICKER_DESCRIPTION}
        >
            <GridContainer
                role="group"
                aria-label={PROFILE_TEXTS.PICKER_TITLE}
                $templateColumns="repeat(auto-fill, minmax(88px, 1fr))"
                $gap="1rem"
            >
                {AVATAR_KEYS.map((key) => (
                    <AvatarOption
                        key={key}
                        avatarKey={key}
                        isSelected={user.avatarKey === key}
                        isSaving={pendingChange === key}
                        isDisabled={isSaving}
                        onSelect={(avatarKey) => save(() => onSelect(avatarKey))}
                    />
                ))}
            </GridContainer>
            {error && (
                <Text variant="error" size="sm" role="alert">
                    {error}
                </Text>
            )}
            <FlexContainer $backgroundColor="transparent">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    $disabledBackGC="transparent"
                    aria-disabled={isDefault || isSaving}
                    loading={pendingChange === 'default'}
                    loadingText={PROFILE_TEXTS.SAVING}
                    onClick={() => save(onReset)}
                >
                    {PROFILE_TEXTS.USE_DEFAULT}
                </Button>
            </FlexContainer>
        </ProfileSection>
    );
};
