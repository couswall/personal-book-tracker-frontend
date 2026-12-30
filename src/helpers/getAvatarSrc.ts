import {AVATAR_IMAGES, DEFAULT_AVATAR} from '@constants/avatars';
import {IUser} from '@store/auth/interfaces';

export const getAvatarSrc = ({avatarUrl, avatarKey}: Pick<IUser, 'avatarUrl' | 'avatarKey'>) => {
    if (avatarUrl) return avatarUrl;
    if (avatarKey) return AVATAR_IMAGES[avatarKey];
    return DEFAULT_AVATAR;
};
