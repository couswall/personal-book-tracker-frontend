import {AVATAR_UPLOAD, AvatarKey} from '@constants/avatars';
import {PHOTO_ERRORS} from '@pages/Profile/profile.constants';

export const getAvatarLabel = (key: AvatarKey): string =>
    `${key.charAt(0).toUpperCase()}${key.slice(1)} avatar`;

export const getPhotoError = ({type, size}: Pick<File, 'type' | 'size'>): string | null => {
    if (!AVATAR_UPLOAD.ACCEPTED_TYPES.includes(type)) return PHOTO_ERRORS.TYPE;
    if (size > AVATAR_UPLOAD.MAX_FILE_SIZE_BYTES) return PHOTO_ERRORS.SIZE;
    return null;
};
