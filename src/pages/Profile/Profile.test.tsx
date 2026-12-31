import {beforeEach, describe, expect, it} from 'vitest';
import {screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {delay, http, HttpResponse} from 'msw';
import {apiUrl, urlWeb} from '@constants/apiEndpoints';
import {AVATAR_KEYS, AvatarKey, DEFAULT_AVATAR} from '@constants/avatars';
import {getBuiltInAvatarSrc} from '@helpers/getAvatarSrc';
import {PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {
    createGate,
    getCurrentAvatar,
    jane,
    profileUrl,
    renderProfile,
    respondWith,
} from '@pages/Profile/profile.testUtils';
import {getAvatarLabel} from '@pages/Profile/profile.utils';
import {server} from '@src/testUtils/mswServer';
import {IUser} from '@store/auth/interfaces';

const janeWithLuna: IUser = {...jane, avatarKey: 'luna'};
const avatarUrl = `${apiUrl}${urlWeb.avatar}`;

const getOption = (key: AvatarKey) => screen.getByRole('button', {name: getAvatarLabel(key)});
const getResetButton = () => screen.getByRole('button', {name: PROFILE_TEXTS.USE_DEFAULT});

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
        expect(getResetButton()).toHaveAttribute('aria-disabled', 'true');
    });

    it('refreshes the stored user from the API', async () => {
        server.use(http.get(profileUrl, () => respondWith(janeWithLuna)));
        renderProfile();

        await waitFor(() => expect(getOption('luna')).toHaveAttribute('aria-pressed', 'true'));
        expect(getCurrentAvatar()).toHaveAttribute('src', getBuiltInAvatarSrc('luna'));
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
        expect(getResetButton()).not.toHaveAttribute('aria-disabled');

        await user.click(getOption('luna'));
        expect(bodies).toEqual([{avatarKey: 'luna'}]);
    });

    it('goes back to the default avatar', async () => {
        server.use(http.delete(avatarUrl, () => respondWith(jane)));
        const {store} = renderProfile(janeWithLuna);

        await userEvent.click(getResetButton());

        await waitFor(() => expect(getCurrentAvatar()).toHaveAttribute('src', DEFAULT_AVATAR));
        expect(store.getState().auth.user.avatarKey).toBeNull();
        expect(getResetButton()).toHaveFocus();
        expect(getResetButton()).toHaveAttribute('aria-disabled', 'true');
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
