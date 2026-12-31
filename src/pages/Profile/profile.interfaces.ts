import {ReactNode} from 'react';
import {AvatarKey} from '@constants/avatars';
import {IUser} from '@store/auth/interfaces';

export type AvatarChange = AvatarKey | 'default' | 'upload';

export interface IPhotoPreview {
    file: File;
    url: string;
}

export interface IProfileSectionProps {
    title: string;
    description: string;
    children: ReactNode;
}

export interface IAvatarPickerProps {
    user: IUser;
    pendingChange: AvatarChange | null;
    onSelect: (key: AvatarKey) => Promise<void>;
    onReset: () => Promise<void>;
}

export interface IAvatarUploadProps {
    pendingChange: AvatarChange | null;
    onUpload: (file: File) => Promise<void>;
}

export interface IAvatarOptionProps {
    avatarKey: AvatarKey;
    isSelected: boolean;
    isSaving: boolean;
    isDisabled: boolean;
    onSelect: (key: AvatarKey) => void;
}
