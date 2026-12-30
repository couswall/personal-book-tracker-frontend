import type {Meta, StoryObj} from '@storybook/react-vite';
import {Avatar} from './index';

const user = {fullName: 'Ada Lovelace', avatarKey: null, avatarUrl: null};

const meta: Meta<typeof Avatar> = {
    title: 'Components/Avatar',
    component: Avatar,
    tags: ['autodocs'],
    argTypes: {
        size: {control: 'text'},
        alt: {control: 'text'},
    },
    args: {
        user,
        size: '96px',
    },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {};
export const BuiltIn: Story = {args: {user: {...user, avatarKey: 'luna'}}};
export const Uploaded: Story = {
    args: {user: {...user, avatarUrl: '/assets/avatars/theo.webp'}},
};
