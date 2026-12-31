import type {Meta, StoryObj} from '@storybook/react-vite';
import {DEFAULT_AVATAR} from '@constants/avatars';
import {getBuiltInAvatarSrc} from '@helpers/getAvatarSrc';
import {Avatar} from './index';

const meta: Meta<typeof Avatar> = {
    title: 'Components/Avatar',
    component: Avatar,
    tags: ['autodocs'],
    argTypes: {
        src: {control: 'text'},
        size: {control: 'text'},
        alt: {control: 'text'},
    },
    args: {
        src: DEFAULT_AVATAR,
        size: '96px',
        alt: 'Ada Lovelace',
    },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {};
export const BuiltIn: Story = {args: {src: getBuiltInAvatarSrc('luna')}};
export const FailedImage: Story = {args: {src: '/assets/avatars/missing.webp'}};
