import {createPrivateClient} from '@api/httpClient';
import {IApiResponse} from '@api/api.interfaces';
import {urlWeb} from '@constants/apiEndpoints';
import {AVATAR_UPLOAD, AvatarKey} from '@constants/avatars';
import {IUser} from '@store/auth/interfaces';

type UserResponse = IApiResponse<{user: IUser}>;

export const getMyProfile = async (): Promise<IUser> => {
    const response = await createPrivateClient().get<UserResponse>(urlWeb.getMyProfile);
    return response.data.user;
};

export const selectAvatar = async (avatarKey: AvatarKey): Promise<IUser> => {
    const response = await createPrivateClient().put<UserResponse>(urlWeb.avatar, {avatarKey});
    return response.data.user;
};

export const uploadAvatar = async (file: File): Promise<IUser> => {
    const formData = new FormData();
    formData.append(AVATAR_UPLOAD.FIELD_NAME, file);
    const response = await createPrivateClient().post<UserResponse>(urlWeb.uploadAvatar, formData);
    return response.data.user;
};

export const removeAvatar = async (): Promise<IUser> => {
    const response = await createPrivateClient().delete<UserResponse>(urlWeb.avatar);
    return response.data.user;
};
