export type AvatarKey =
    | 'reader'
    | 'felix'
    | 'aneka'
    | 'milo'
    | 'luna'
    | 'oliver'
    | 'sofia'
    | 'leo'
    | 'maya'
    | 'nico'
    | 'iris'
    | 'theo';

// Must match the AvatarKey enum in the backend, in the same order.
export const AVATAR_KEYS: readonly AvatarKey[] = [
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
    'theo',
];

export const AVATAR_IMAGES: Record<AvatarKey, string> = {
    reader: '/assets/avatars/reader.webp',
    felix: '/assets/avatars/felix.webp',
    aneka: '/assets/avatars/aneka.webp',
    milo: '/assets/avatars/milo.webp',
    luna: '/assets/avatars/luna.webp',
    oliver: '/assets/avatars/oliver.webp',
    sofia: '/assets/avatars/sofia.webp',
    leo: '/assets/avatars/leo.webp',
    maya: '/assets/avatars/maya.webp',
    nico: '/assets/avatars/nico.webp',
    iris: '/assets/avatars/iris.webp',
    theo: '/assets/avatars/theo.webp',
};

export const DEFAULT_AVATAR = '/assets/avatar-robot.jpg';

export const AVATAR_UPLOAD = {
    FIELD_NAME: 'avatar',
    MAX_FILE_SIZE_BYTES: 2 * 1024 * 1024,
    ACCEPTED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
};
