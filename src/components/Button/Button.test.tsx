import {FormEvent} from 'react';
import {describe, expect, it, vi} from 'vitest';
import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {Button} from '@components/index';
import {renderWithProviders} from '@src/testUtils/renderWithProviders';

describe('Button', () => {
    it.each([
        ['loading', {loading: true}],
        ['aria-disabled', {'aria-disabled': true}],
    ])('stays focusable but ignores clicks while %s', async (_, props) => {
        const onClick = vi.fn();
        renderWithProviders(
            <Button onClick={onClick} {...props}>
                Save
            </Button>
        );
        const button = screen.getByRole('button', {name: 'Save'});

        await userEvent.click(button);
        await userEvent.keyboard('{Enter}');

        expect(button).toHaveFocus();
        expect(button).toHaveAttribute('aria-disabled', 'true');
        expect(onClick).not.toHaveBeenCalled();
    });

    it('does not submit its form while loading, by click or by Enter in a field', async () => {
        const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
        const renderForm = (loading: boolean) => (
            <form onSubmit={onSubmit}>
                <input aria-label="Name" />
                <Button type="submit" loading={loading}>
                    Save
                </Button>
            </form>
        );
        const {unmount} = renderWithProviders(renderForm(true));

        await userEvent.click(screen.getByRole('button'));
        await userEvent.type(screen.getByLabelText('Name'), 'Jane{Enter}');
        expect(onSubmit).not.toHaveBeenCalled();
        unmount();

        renderWithProviders(renderForm(false));
        await userEvent.type(screen.getByLabelText('Name'), 'Jane{Enter}');
        expect(onSubmit).toHaveBeenCalledTimes(1);
    });
});
