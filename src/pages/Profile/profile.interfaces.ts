import {AvatarKey} from '@constants/avatars';
import {IUser} from '@store/auth/interfaces';

export type AvatarChange = AvatarKey | 'default';

export interface IAvatarPickerProps {
    user: IUser;
    pendingChange: AvatarChange | null;
    error: string | null;
    onSelect: (key: AvatarKey) => void;
    onReset: () => void;
}

export interface IAvatarOptionProps {
    avatarKey: AvatarKey;
    isSelected: boolean;
    isSaving: boolean;
    isDisabled: boolean;
    onSelect: (key: AvatarKey) => void;
}
