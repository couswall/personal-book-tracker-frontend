import {useEffect, useState} from 'react';
import {PHOTO_ERRORS} from '@pages/Profile/profile.constants';
import {IPhotoPreview} from '@pages/Profile/profile.interfaces';
import {getPhotoError} from '@pages/Profile/profile.utils';

export const usePhotoPreview = () => {
    const [photo, setPhoto] = useState<IPhotoPreview | null>(null);
    const [error, setError] = useState<string | null>(null);
    const url = photo?.url;

    useEffect(() => {
        if (!url) return;
        return () => URL.revokeObjectURL(url);
    }, [url]);

    const choose = (file: File) => {
        const photoError = getPhotoError(file);
        setError(photoError);
        setPhoto(photoError ? null : {file, url: URL.createObjectURL(file)});
    };

    const clear = () => {
        setPhoto(null);
        setError(null);
    };

    const rejectUnreadable = () => {
        setPhoto(null);
        setError(PHOTO_ERRORS.UNREADABLE);
    };

    return {photo, error, setError, choose, clear, rejectUnreadable};
};
