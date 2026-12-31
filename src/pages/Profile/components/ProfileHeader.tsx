import {Avatar, FlexContainer} from '@components/index';
import {getAvatarSrc} from '@helpers/getAvatarSrc';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {UserDetail} from '@pages/Profile/profile.styled';
import {IUser} from '@store/auth/interfaces';

export const ProfileHeader = ({user}: {user: IUser}) => (
    <FlexContainer
        $alignItems="center"
        $gap="1.5rem"
        $padding="1.5rem"
        $border="1px solid"
        $borderRadius="0.75rem"
        $smallFlexDir="column"
        backgroundColorVariant="secondary"
    >
        <Avatar src={getAvatarSrc(user)} size="120px" alt={PROFILE_TEXTS.CURRENT_AVATAR_ALT} />
        <FlexContainer $flexDirection="column" $gap="0.25rem" $backgroundColor="transparent">
            <UserDetail as="h2" size="2xl" weight="bold">
                {user.fullName}
            </UserDetail>
            <UserDetail variant="muted">{`@${user.username}`}</UserDetail>
            <UserDetail variant="muted">{user.email}</UserDetail>
        </FlexContainer>
    </FlexContainer>
);
