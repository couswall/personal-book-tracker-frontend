import {useId} from 'react';
import {
    BaseContainer,
    Button,
    FlexContainer,
    GridContainer,
    Text,
    TitleH4,
} from '@components/index';
import {AVATAR_KEYS} from '@constants/avatars';
import {AvatarOption} from '@pages/Profile/components/AvatarOption';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {IAvatarPickerProps} from '@pages/Profile/profile.interfaces';

export const AvatarPicker = ({
    user,
    pendingChange,
    error,
    onSelect,
    onReset,
}: IAvatarPickerProps) => {
    const titleId = useId();
    const isSaving = pendingChange !== null;
    const isDefault = !user.avatarKey && !user.avatarUrl;

    return (
        <FlexContainer
            as="section"
            aria-labelledby={titleId}
            $flexDirection="column"
            $gap="1.5rem"
            $padding="1.5rem"
            $border="1px solid"
            $borderRadius="0.75rem"
            backgroundColorVariant="secondary"
        >
            <BaseContainer $backgroundColor="transparent">
                <TitleH4 as="h2" id={titleId}>
                    {PROFILE_TEXTS.PICKER_TITLE}
                </TitleH4>
                <Text size="sm" variant="muted">
                    {PROFILE_TEXTS.PICKER_DESCRIPTION}
                </Text>
            </BaseContainer>
            <GridContainer
                role="group"
                aria-labelledby={titleId}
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
                        onSelect={onSelect}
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
                    disabled={isDefault || isSaving}
                    loading={pendingChange === 'default'}
                    loadingText={PROFILE_TEXTS.SAVING}
                    onClick={onReset}
                >
                    {PROFILE_TEXTS.USE_DEFAULT}
                </Button>
            </FlexContainer>
        </FlexContainer>
    );
};
