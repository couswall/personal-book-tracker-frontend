import {forwardRef, MouseEvent} from 'react';
import {ButtonProps} from '@components/Button/buttonVariants';
import {StyledButton, ButtonSpinner, ButtonContent} from '@components/Button/StyledButton';

export type {ButtonProps} from '@components/Button/buttonVariants';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            loading,
            loadingText,
            leftIcon,
            rightIcon,
            onClick,
            'aria-disabled': ariaDisabled,
            children,
            ...props
        },
        ref
    ) => {
        // Unlike disabled, aria-disabled keeps keyboard focus on the button.
        const isInert = loading || ariaDisabled === true || ariaDisabled === 'true';

        const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
            if (isInert) {
                // Also stops a submit button from submitting its form.
                event.preventDefault();
                return;
            }
            onClick?.(event);
        };

        return (
            <StyledButton
                ref={ref}
                aria-busy={loading}
                aria-disabled={isInert || undefined}
                onClick={handleClick}
                {...props}
            >
                {loading ? (
                    <ButtonContent>
                        <ButtonSpinner aria-hidden="true" />
                        {loadingText ?? children}
                    </ButtonContent>
                ) : leftIcon || rightIcon ? (
                    <ButtonContent>
                        {leftIcon}
                        {children}
                        {rightIcon}
                    </ButtonContent>
                ) : (
                    children
                )}
            </StyledButton>
        );
    }
);

Button.displayName = 'Button';
