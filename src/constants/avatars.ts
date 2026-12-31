const defineAvatarKeys = <Key extends string>(...keys: Key[]): readonly Key[] => keys;

// Must match the AvatarKey enum in the backend, in the same order.
// Each key needs an image in public/assets/avatars/<key>.webp.
export const AVATAR_KEYS = defineAvatarKeys(
    'reader',
    'felix',
    'aneka',
    'milo',
    'luna',
    'oliver',
    'sofia',
    'leo',
    'maya',
    'nico',
    'iris',
    'theo'
);

export type AvatarKey = (typeof AVATAR_KEYS)[number];

export const DEFAULT_AVATAR = '/assets/avatar-robot.jpg';

export const AVATAR_UPLOAD = {
    FIELD_NAME: 'avatar',
    MAX_FILE_SIZE_BYTES: 2 * 1024 * 1024,
    ACCEPTED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
};
