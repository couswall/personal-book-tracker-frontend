import styled from 'styled-components';

export const StarsGroup = styled.div<{$disabled?: boolean}>`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 4px;
    cursor: ${({$disabled}) => ($disabled ? 'not-allowed' : 'pointer')};
    opacity: ${({$disabled}) => ($disabled ? 0.6 : 1)};

    &:focus-visible {
        outline: 2px solid ${({theme}) => theme.colors.primaryColor};
        outline-offset: 4px;
    }
`;

export const Star = styled.span`
    position: relative;
    display: inline-flex;
`;

export const HalfHitArea = styled.span<{$side: 'left' | 'right'}>`
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    left: ${({$side}) => ($side === 'left' ? '0' : '50%')};
`;
