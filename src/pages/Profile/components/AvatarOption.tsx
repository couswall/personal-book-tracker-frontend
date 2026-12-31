import {Avatar, Icon} from '@components/index';
import {ButtonSpinner} from '@components/Button/StyledButton';
import {getBuiltInAvatarSrc} from '@helpers/getAvatarSrc';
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
        if (!isSelected) onSelect(avatarKey);
    };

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
            <Avatar src={getBuiltInAvatarSrc(avatarKey)} size="72px" alt="" />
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
