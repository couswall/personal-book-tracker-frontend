import {ComponentProps} from 'react';
import {describe, expect, it} from 'vitest';
import {fireEvent, render, screen} from '@testing-library/react';
import {Avatar} from '@components/Avatar/index';
import {AVATAR_IMAGES, DEFAULT_AVATAR} from '@constants/avatars';

const user: ComponentProps<typeof Avatar>['user'] = {
    fullName: 'Jane Doe',
    avatarKey: null,
    avatarUrl: null,
};
const brokenUrl = 'https://example.com/broken.webp';
const brokenUser = {...user, avatarUrl: brokenUrl};
const lunaUser: typeof user = {...user, avatarKey: 'luna'};

const getImage = () => screen.getByRole('img', {name: 'Jane Doe'});

describe('Avatar', () => {
    it('shows the image chosen by the user, named after them', () => {
        render(<Avatar user={lunaUser} size="32px" />);

        expect(getImage()).toHaveAttribute('src', AVATAR_IMAGES.luna);
    });

    it('can be decorative', () => {
        render(<Avatar user={user} size="32px" alt="" />);

        expect(screen.getByRole('presentation')).toHaveAttribute('alt', '');
    });

    it('falls back to the default avatar when the image fails to load', () => {
        render(<Avatar user={brokenUser} size="32px" />);

        fireEvent.error(getImage());

        expect(getImage()).toHaveAttribute('src', DEFAULT_AVATAR);
    });

    it('tries again every time the image changes after a failure', () => {
        const {rerender} = render(<Avatar user={brokenUser} size="32px" />);
        fireEvent.error(getImage());

        rerender(<Avatar user={lunaUser} size="32px" />);
        expect(getImage()).toHaveAttribute('src', AVATAR_IMAGES.luna);

        rerender(<Avatar user={brokenUser} size="32px" />);
        expect(getImage()).toHaveAttribute('src', brokenUrl);
    });
});
