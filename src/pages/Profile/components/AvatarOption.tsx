import {Avatar, Icon} from '@components/index';
import {ButtonSpinner} from '@components/Button/StyledButton';
import {IAvatarOptionProps} from '@pages/Profile/profile.interfaces';
import {AvatarOptionButton, OptionBadge} from '@pages/Profile/profile.styled';
import {getAvatarLabel} from '@pages/Profile/profile.utils';

export const AvatarOption = ({
    avatarKey,
    isSelected,
    isSaving,
    isDisabled,
    onSelect,
}: IAvatarOptionProps) => {
    const handleClick = () => {
        if (!isDisabled && !isSelected) onSelect(avatarKey);
    };

    // aria-disabled instead of disabled, so keyboard focus stays here while saving.
    return (
        <AvatarOptionButton
            type="button"
            $isSelected={isSelected}
            aria-label={getAvatarLabel(avatarKey)}
            aria-pressed={isSelected}
            aria-disabled={isDisabled}
            aria-busy={isSaving}
            onClick={handleClick}
        >
            <Avatar user={{fullName: '', avatarKey, avatarUrl: null}} size="72px" alt="" />
            {(isSaving || isSelected) && (
                <OptionBadge aria-hidden="true">
                    {isSaving ? (
                        <ButtonSpinner />
                    ) : (
                        <Icon className="fa-solid fa-circle-check" size="lg" />
                    )}
                </OptionBadge>
            )}
        </AvatarOptionButton>
    );
};
