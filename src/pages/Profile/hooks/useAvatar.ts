import {useEffect, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {AvatarKey} from '@constants/avatars';
import {getErrorMessage} from '@helpers/getErrorMessage';
import {getMyProfile, removeAvatar, selectAvatar} from '@pages/Profile/profile.api';
import {AvatarChange} from '@pages/Profile/profile.interfaces';
import {updateUser} from '@store/auth/authSlice';
import {IUser} from '@store/auth/interfaces';
import {AppDispatch} from '@store/store';

export const useAvatar = () => {
    const dispatch = useDispatch<AppDispatch>();
    const inFlightRef = useRef(false);
    const hasStartedChangeRef = useRef(false);
    const [pendingChange, setPendingChange] = useState<AvatarChange | null>(null);
    const [error, setError] = useState<string | null>(null);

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
        if (inFlightRef.current) return;
        inFlightRef.current = true;
        hasStartedChangeRef.current = true;
        setPendingChange(change);
        setError(null);
        try {
            dispatch(updateUser(await request()));
        } catch (saveError) {
            setError(getErrorMessage(saveError));
        } finally {
            inFlightRef.current = false;
            setPendingChange(null);
        }
    };

    return {
        pendingChange,
        error,
        select: (key: AvatarKey) => saveChange(key, () => selectAvatar(key)),
        reset: () => saveChange('default', removeAvatar),
    };
};
