import {screen} from '@testing-library/react';
import {HttpResponse} from 'msw';
import {apiUrl, urlWeb} from '@constants/apiEndpoints';
import {Profile} from '@pages/Profile/Profile';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {renderWithProviders} from '@src/testUtils/renderWithProviders';
import {authSlice} from '@store/auth/authSlice';
import {AuthStatus, IUser} from '@store/auth/interfaces';

export const jane: IUser = {
    id: 1,
    fullName: 'Jane Doe',
    username: 'jane',
    email: 'jane@test.com',
    avatarKey: null,
    avatarUrl: null,
};
export const profileUrl = `${apiUrl}${urlWeb.getMyProfile}`;

export const respondWith = (user: IUser) =>
    HttpResponse.json({success: true, message: '', data: {user}});

export const createGate = () => {
    let open = () => {};
    const opened = new Promise<void>((resolve) => {
        open = resolve;
    });
    return {open: () => open(), opened};
};

export const renderProfile = (user: IUser = jane) =>
    renderWithProviders(<Profile />, {
        preloadedState: {
            auth: {
                ...authSlice.getInitialState(),
                status: AuthStatus.Authenticated,
                token: 'abc123',
                user,
            },
        },
    });

export const getCurrentAvatar = () =>
    screen.getByRole('img', {name: PROFILE_TEXTS.CURRENT_AVATAR_ALT});
