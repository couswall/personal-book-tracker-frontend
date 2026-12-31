import {AvatarKey, DEFAULT_AVATAR} from '@constants/avatars';
import {IUser} from '@store/auth/interfaces';

export const getBuiltInAvatarSrc = (key: AvatarKey) => `/assets/avatars/${key}.webp`;

export const getAvatarSrc = ({avatarUrl, avatarKey}: Pick<IUser, 'avatarUrl' | 'avatarKey'>) => {
    if (avatarUrl) return avatarUrl;
    if (avatarKey) return getBuiltInAvatarSrc(avatarKey);
    return DEFAULT_AVATAR;
};
