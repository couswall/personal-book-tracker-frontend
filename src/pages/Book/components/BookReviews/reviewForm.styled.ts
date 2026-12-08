import styled from 'styled-components';

export const FieldLabel = styled.label`
    display: block;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: ${({theme}) => theme.colors.text.theme};
`;

export const ReviewTextArea = styled.textarea<{$hasError?: boolean}>`
    width: 100%;
    box-sizing: border-box;
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
    border: 1px solid
        ${({$hasError, theme}) => ($hasError ? theme.colors.danger : theme.colors.borderColor)};
    background-color: ${({theme}) => theme.colors.input.inputBackground};
    color: ${({theme}) => theme.colors.text.theme};
    font-family: inherit;
    font-size: 0.9375rem;
    line-height: 1.5;
    resize: vertical;

    &:focus {
        outline: 2px solid ${({theme}) => theme.colors.primaryColor};
        outline-offset: 1px;
    }

    &:disabled {
        opacity: 0.6;
    }
`;
