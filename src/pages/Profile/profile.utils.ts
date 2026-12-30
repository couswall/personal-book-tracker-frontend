import {AvatarKey} from '@constants/avatars';

export const getAvatarLabel = (key: AvatarKey): string =>
    `${key.charAt(0).toUpperCase()}${key.slice(1)} avatar`;
