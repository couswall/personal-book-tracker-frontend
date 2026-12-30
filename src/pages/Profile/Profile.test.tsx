import {beforeEach, describe, expect, it} from 'vitest';
import {screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {delay, http, HttpResponse} from 'msw';
import {apiUrl, urlWeb} from '@constants/apiEndpoints';
import {AVATAR_IMAGES, AVATAR_KEYS, AvatarKey, DEFAULT_AVATAR} from '@constants/avatars';
import {Profile} from '@pages/Profile/Profile';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {getAvatarLabel} from '@pages/Profile/profile.utils';
import {server} from '@src/testUtils/mswServer';
import {renderWithProviders} from '@src/testUtils/renderWithProviders';
import {authSlice} from '@store/auth/authSlice';
import {AuthStatus, IUser} from '@store/auth/interfaces';

const jane: IUser = {
    id: 1,
    fullName: 'Jane Doe',
    username: 'jane',
    email: 'jane@test.com',
    avatarKey: null,
    avatarUrl: null,
};
const janeWithLuna: IUser = {...jane, avatarKey: 'luna'};
const profileUrl = `${apiUrl}${urlWeb.getMyProfile}`;
const avatarUrl = `${apiUrl}${urlWeb.avatar}`;

const respondWith = (user: IUser) => HttpResponse.json({success: true, message: '', data: {user}});

const createGate = () => {
    let open = () => {};
    const opened = new Promise<void>((resolve) => {
        open = resolve;
    });
    return {open: () => open(), opened};
};

const renderProfile = (user: IUser = jane) =>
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

const getOption = (key: AvatarKey) => screen.getByRole('button', {name: getAvatarLabel(key)});
const getResetButton = () => screen.getByRole('button', {name: PROFILE_TEXTS.USE_DEFAULT});
const getCurrentAvatar = () => screen.getByRole('img', {name: PROFILE_TEXTS.CURRENT_AVATAR_ALT});

describe('Profile', () => {
    beforeEach(() => {
        server.use(http.get(profileUrl, () => new HttpResponse(null, {status: 500})));
    });

    it('shows the stored user at once and the 12 options, with the default active', () => {
        renderProfile();

        expect(screen.getByRole('heading', {name: 'Jane Doe'})).toBeInTheDocument();
        expect(screen.getByText('@jane')).toBeInTheDocument();
        expect(screen.getByText('jane@test.com')).toBeInTheDocument();
        expect(getCurrentAvatar()).toHaveAttribute('src', DEFAULT_AVATAR);
        AVATAR_KEYS.forEach((key) =>
            expect(getOption(key)).toHaveAttribute('aria-pressed', 'false')
        );
        expect(getResetButton()).toBeDisabled();
    });

    it('refreshes the stored user from the API', async () => {
        server.use(http.get(profileUrl, () => respondWith(janeWithLuna)));
        renderProfile();

        await waitFor(() => expect(getOption('luna')).toHaveAttribute('aria-pressed', 'true'));
        expect(getCurrentAvatar()).toHaveAttribute('src', AVATAR_IMAGES.luna);
    });

    it('saves the clicked avatar, updates the store and ignores clicks while saving', async () => {
        const bodies: unknown[] = [];
        const saving = createGate();
        server.use(
            http.put(avatarUrl, async ({request}) => {
                bodies.push(await request.json());
                await saving.opened;
                return respondWith(janeWithLuna);
            })
        );
        const {store} = renderProfile();
        const user = userEvent.setup();

        await user.click(getOption('luna'));
        expect(getOption('luna')).toHaveAttribute('aria-busy', 'true');
        await user.click(getOption('theo'));
        saving.open();

        await waitFor(() => expect(getOption('luna')).toHaveAttribute('aria-pressed', 'true'));
        expect(store.getState().auth.user).toEqual(janeWithLuna);
        expect(getResetButton()).toBeEnabled();

        await user.click(getOption('luna'));
        expect(bodies).toEqual([{avatarKey: 'luna'}]);
    });

    it('goes back to the default avatar', async () => {
        server.use(http.delete(avatarUrl, () => respondWith(jane)));
        const {store} = renderProfile(janeWithLuna);

        await userEvent.click(getResetButton());

        await waitFor(() => expect(getCurrentAvatar()).toHaveAttribute('src', DEFAULT_AVATAR));
        expect(store.getState().auth.user.avatarKey).toBeNull();
        expect(getResetButton()).toBeDisabled();
    });

    it('shows the API error, keeps the current avatar and lets the user retry', async () => {
        server.use(
            http.put(
                avatarUrl,
                () =>
                    HttpResponse.json(
                        {success: false, error: {message: 'avatarKey is not valid'}},
                        {status: 400}
                    ),
                {once: true}
            ),
            http.put(avatarUrl, () => respondWith(janeWithLuna))
        );
        renderProfile();
        const user = userEvent.setup();

        await user.click(getOption('luna'));
        expect(await screen.findByRole('alert')).toHaveTextContent('avatarKey is not valid');
        expect(getCurrentAvatar()).toHaveAttribute('src', DEFAULT_AVATAR);

        await user.click(getOption('luna'));
        await waitFor(() => expect(getOption('luna')).toHaveAttribute('aria-pressed', 'true'));
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('drops the profile refresh when the user has already started a change', async () => {
        const refresh = createGate();
        server.use(
            http.get(profileUrl, async () => {
                await refresh.opened;
                return respondWith({...jane, fullName: 'Outdated Jane'});
            }),
            http.put(avatarUrl, () => respondWith(janeWithLuna))
        );
        const {store} = renderProfile();

        await userEvent.click(getOption('luna'));
        await waitFor(() => expect(getOption('luna')).toHaveAttribute('aria-pressed', 'true'));
        refresh.open();
        await delay(100);

        expect(store.getState().auth.user).toEqual(janeWithLuna);
    });
});
