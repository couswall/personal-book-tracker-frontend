import styled from 'styled-components';
import {Button, Text} from '@components/index';

export const AvatarOptionButton = styled(Button).attrs({variant: 'ghost'})<{$isSelected: boolean}>`
    position: relative;
    justify-self: center;
    height: auto;
    padding: 4px;
    border: 3px solid
        ${(props) => (props.$isSelected ? props.theme.colors.primaryColor : 'transparent')};
    border-radius: 50%;

    &[aria-disabled='true'] {
        cursor: not-allowed;
        opacity: 0.6;
    }

    &[aria-busy='true'] {
        opacity: 1;
    }
`;

// The upload buttons use aria-disabled, so keyboard focus isn't lost while saving.
export const UploadButton = styled(Button)`
    &[aria-disabled='true'] {
        cursor: not-allowed;
        opacity: 0.6;
    }
`;

export const OptionBadge = styled.span`
    position: absolute;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    color: ${(props) => props.theme.colors.primaryColor};
    background-color: ${(props) => props.theme.colors.backgroundSecondary};
`;

export const UserDetail = styled(Text)`
    overflow-wrap: anywhere;
`;
