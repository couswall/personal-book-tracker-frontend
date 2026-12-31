import {describe, expect, it} from 'vitest';
import {fireEvent, render, screen} from '@testing-library/react';
import {Avatar} from '@components/Avatar/index';
import {DEFAULT_AVATAR} from '@constants/avatars';

const src = 'https://example.com/jane.webp';
const brokenSrc = 'https://example.com/broken.webp';

const getImage = () => screen.getByRole('img', {name: 'Jane Doe'});

describe('Avatar', () => {
    it('shows the given image', () => {
        render(<Avatar src={src} size="32px" alt="Jane Doe" />);

        expect(getImage()).toHaveAttribute('src', src);
    });

    it('can be decorative', () => {
        render(<Avatar src={src} size="32px" alt="" />);

        expect(screen.getByRole('presentation')).toHaveAttribute('alt', '');
    });

    it('falls back to the default avatar when the image fails to load', () => {
        render(<Avatar src={brokenSrc} size="32px" alt="Jane Doe" />);

        fireEvent.error(getImage());

        expect(getImage()).toHaveAttribute('src', DEFAULT_AVATAR);
    });

    it('tries again every time the image changes after a failure', () => {
        const {rerender} = render(<Avatar src={brokenSrc} size="32px" alt="Jane Doe" />);
        fireEvent.error(getImage());

        rerender(<Avatar src={src} size="32px" alt="Jane Doe" />);
        expect(getImage()).toHaveAttribute('src', src);

        rerender(<Avatar src={brokenSrc} size="32px" alt="Jane Doe" />);
        expect(getImage()).toHaveAttribute('src', brokenSrc);
    });
});
