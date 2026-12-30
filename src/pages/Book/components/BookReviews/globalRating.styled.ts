import styled from 'styled-components';

export const RatingGrid = styled.div`
    display: grid;
    gap: 2rem;
    background-color: inherit;

    @media (min-width: ${({theme}) => theme.breakpoints.md ?? '768px'}) {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        align-items: center;
    }
`;

export const GlobalScoreCol = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding-bottom: 2rem;
    border-bottom: 1px solid ${({theme}) => theme.colors.borderColor};

    @media (min-width: ${({theme}) => theme.breakpoints.md ?? '768px'}) {
        grid-column: span 4 / span 4;
        align-items: flex-start;
        text-align: left;
        border-bottom: none;
        padding-bottom: 0;
        border-right: 1px solid ${({theme}) => theme.colors.borderColor};
        padding-right: 2rem;
    }
`;

export const BigScoreValue = styled.span`
    font-size: 3rem;
    font-weight: bold;
    color: ${({theme}) => theme.colors.text.theme};
    margin-bottom: 0.5rem;

    @media (min-width: ${({theme}) => theme.breakpoints.lg ?? '1024px'}) {
        font-size: 4.5rem;
    }
`;

export const ProgressBarsCol = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    @media (min-width: ${({theme}) => theme.breakpoints.md ?? '768px'}) {
        grid-column: span 8 / span 8;
    }
`;

export const RatingBarButton = styled.button<{$active: boolean}>`
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
    padding: 0.375rem 0.5rem;
    font-family: inherit;
    color: ${({theme}) => theme.colors.text.theme};
    background-color: ${({$active, theme}) =>
        $active ? `${theme.colors.primaryColor}1A` : 'transparent'};
    border: 1px solid
        ${({$active, theme}) => ($active ? `${theme.colors.primaryColor}66` : 'transparent')};
    border-radius: 0.5rem;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
        background-color: ${({theme}) => theme.colors.primaryColor}14;
    }

    &:focus-visible {
        outline: 2px solid ${({theme}) => theme.colors.primaryColor};
        outline-offset: 2px;
    }
`;

export const ProgressBarTrack = styled.div`
    flex-grow: 1;
    height: 0.625rem;
    background-color: ${({theme}) => theme.colors.borderColor};
    border-radius: 2rem;
    overflow: hidden;
`;

export const ProgressBarFill = styled.div<{$percentage: number}>`
    height: 100%;
    background-color: ${({theme}) => theme.colors.primaryColor};
    width: ${({$percentage}) => $percentage}%;
    border-radius: 2rem;
`;
