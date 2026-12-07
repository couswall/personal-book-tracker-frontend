import {describe, expect, it, vi} from 'vitest';
import {fireEvent, screen} from '@testing-library/react';
import {RatingInput} from '@components/RatingInput/index';
import {renderWithProviders} from '@src/testUtils/renderWithProviders';

const renderInput = (value: number | null, disabled = false) => {
    const onChange = vi.fn();
    const view = renderWithProviders(
        <RatingInput value={value} onChange={onChange} ariaLabel="Rating" disabled={disabled} />
    );
    const clickRating = (rating: number) => {
        const target = view.container.querySelector(`[data-rating="${rating}"]`);
        if (!target) throw new Error(`No hit area for ${rating}`);
        fireEvent.click(target);
    };
    return {onChange, clickRating, slider: screen.getByRole('slider', {name: 'Rating'})};
};

describe('RatingInput', () => {
    it('selects half and full stars on click', () => {
        const {onChange, clickRating} = renderInput(null);

        clickRating(2.5);
        clickRating(4);

        expect(onChange).toHaveBeenNthCalledWith(1, 2.5);
        expect(onChange).toHaveBeenNthCalledWith(2, 4);
    });

    it('never selects less than 1 star', () => {
        const {onChange, clickRating} = renderInput(null);

        clickRating(0.5);

        expect(onChange).toHaveBeenCalledWith(1);
    });

    it('changes the rating by half a star with the arrow keys', () => {
        const {onChange, slider} = renderInput(3);

        fireEvent.keyDown(slider, {key: 'ArrowRight'});
        fireEvent.keyDown(slider, {key: 'ArrowLeft'});
        fireEvent.keyDown(slider, {key: 'End'});

        expect(onChange.mock.calls).toEqual([[3.5], [2.5], [5]]);
    });

    it('exposes the value to screen readers', () => {
        const {slider} = renderInput(4.5);

        expect(slider).toHaveAttribute('aria-valuenow', '4.5');
        expect(slider).toHaveAttribute('aria-valuetext', '4.5 out of 5');
    });

    it('ignores input when disabled', () => {
        const {onChange, clickRating, slider} = renderInput(2, true);

        clickRating(3);
        fireEvent.keyDown(slider, {key: 'ArrowRight'});

        expect(onChange).not.toHaveBeenCalled();
    });
});
