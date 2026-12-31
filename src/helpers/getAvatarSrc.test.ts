import {describe, expect, it} from 'vitest';
import {AVATAR_KEYS, DEFAULT_AVATAR} from '@constants/avatars';
import {getAvatarSrc, getBuiltInAvatarSrc} from '@helpers/getAvatarSrc';

const uploadedUrl = 'https://res.cloudinary.com/demo/image/upload/v1/avatar.webp';

describe('getAvatarSrc', () => {
    it('uses the uploaded picture when there is one', () => {
        expect(getAvatarSrc({avatarUrl: uploadedUrl, avatarKey: null})).toBe(uploadedUrl);
    });

    it('prefers the uploaded picture over a built-in avatar', () => {
        expect(getAvatarSrc({avatarUrl: uploadedUrl, avatarKey: 'luna'})).toBe(uploadedUrl);
    });

    it.each(AVATAR_KEYS)('uses the built-in image for "%s"', (avatarKey) => {
        expect(getAvatarSrc({avatarUrl: null, avatarKey})).toBe(getBuiltInAvatarSrc(avatarKey));
    });

    it('uses the default avatar when nothing is set', () => {
        expect(getAvatarSrc({avatarUrl: null, avatarKey: null})).toBe(DEFAULT_AVATAR);
    });
});

describe('AVATAR_KEYS', () => {
    it('lists the 12 backend keys in order', () => {
        expect(AVATAR_KEYS.join(', ')).toBe(
            'reader, felix, aneka, milo, luna, oliver, sofia, leo, maya, nico, iris, theo'
        );
    });
});
