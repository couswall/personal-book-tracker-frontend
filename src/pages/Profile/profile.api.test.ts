import {beforeEach, describe, expect, it, vi} from 'vitest';
import {createPrivateClient} from '@api/httpClient';
import {IHttpClient} from '@api/api.interfaces';
import {IUser} from '@store/auth/interfaces';
import {getMyProfile, removeAvatar, selectAvatar, uploadAvatar} from '@pages/Profile/profile.api';

vi.mock('@api/httpClient', () => ({
    createPrivateClient: vi.fn(),
}));

const user: IUser = {
    id: 1,
    fullName: 'Jane Doe',
    username: 'jane',
    email: 'jane@test.com',
    avatarKey: 'luna',
    avatarUrl: null,
};

const mockClient = () => {
    const respond = () => vi.fn().mockResolvedValue({success: true, message: '', data: {user}});
    const client = {
        get: respond(),
        post: respond(),
        put: respond(),
        patch: respond(),
        delete: respond(),
    } satisfies IHttpClient;
    vi.mocked(createPrivateClient).mockReturnValue(client);
    return client;
};

describe('profile.api', () => {
    beforeEach(() => vi.mocked(createPrivateClient).mockReset());

    it('getMyProfile returns the user', async () => {
        const client = mockClient();

        await expect(getMyProfile()).resolves.toEqual(user);
        expect(client.get).toHaveBeenCalledWith('user/me');
    });

    it('selectAvatar sends the key and returns the user', async () => {
        const client = mockClient();

        await expect(selectAvatar('luna')).resolves.toEqual(user);
        expect(client.put).toHaveBeenCalledWith('user/me/avatar', {avatarKey: 'luna'});
    });

    it('uploadAvatar sends only the file, in the "avatar" field', async () => {
        const client = mockClient();
        const file = new File(['photo'], 'me.png', {type: 'image/png'});

        await expect(uploadAvatar(file)).resolves.toEqual(user);

        expect(client.post).toHaveBeenCalledTimes(1);
        const [url, body] = client.post.mock.calls[0];
        expect(url).toBe('user/me/avatar/upload');
        expect(body).toBeInstanceOf(FormData);
        expect([...body.keys()]).toEqual(['avatar']);
        expect(body.get('avatar')).toBe(file);
    });

    it('removeAvatar deletes the avatar and returns the user', async () => {
        const client = mockClient();

        await expect(removeAvatar()).resolves.toEqual(user);
        expect(client.delete).toHaveBeenCalledWith('user/me/avatar');
    });
});
