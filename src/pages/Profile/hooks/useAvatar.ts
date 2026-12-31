import {useEffect, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {AvatarKey} from '@constants/avatars';
import {getMyProfile, removeAvatar, selectAvatar, uploadAvatar} from '@pages/Profile/profile.api';
import {AvatarChange} from '@pages/Profile/profile.interfaces';
import {updateUser} from '@store/auth/authSlice';
import {IUser} from '@store/auth/interfaces';
import {AppDispatch} from '@store/store';

export const useAvatar = () => {
    const dispatch = useDispatch<AppDispatch>();
    const hasStartedChangeRef = useRef(false);
    const [pendingChange, setPendingChange] = useState<AvatarChange | null>(null);

    useEffect(() => {
        let active = true;
        getMyProfile()
            .then((user) => {
                if (active && !hasStartedChangeRef.current) dispatch(updateUser(user));
            })
            // The stored user is already on screen, so a failed refresh needs no message.
            .catch(() => undefined);
        return () => {
            active = false;
        };
    }, [dispatch]);

    const saveChange = async (change: AvatarChange, request: () => Promise<IUser>) => {
        hasStartedChangeRef.current = true;
        setPendingChange(change);
        try {
            dispatch(updateUser(await request()));
        } finally {
            setPendingChange(null);
        }
    };

    return {
        pendingChange,
        select: (key: AvatarKey) => saveChange(key, () => selectAvatar(key)),
        upload: (file: File) => saveChange('upload', () => uploadAvatar(file)),
        reset: () => saveChange('default', removeAvatar),
    };
};
