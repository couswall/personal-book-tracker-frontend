import {useState} from 'react';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {RatingInput} from './index';

const meta: Meta<typeof RatingInput> = {
    title: 'Components/RatingInput',
    component: RatingInput,
    tags: ['autodocs'],
    args: {
        value: null,
        ariaLabel: 'Your rating',
    },
    render: (args) => {
        const [value, setValue] = useState<number | null>(args.value);
        return <RatingInput {...args} value={value} onChange={setValue} />;
    },
};

export default meta;
type Story = StoryObj<typeof RatingInput>;

export const Default: Story = {};
export const WithValue: Story = {args: {value: 3.5}};
export const Large: Story = {args: {value: 4, size: '2.25rem'}};
export const Disabled: Story = {args: {value: 2.5, disabled: true}};
