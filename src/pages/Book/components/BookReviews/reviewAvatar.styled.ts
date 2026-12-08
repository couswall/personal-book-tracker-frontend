import styled from 'styled-components';

const InitialsAvatarBase = styled.div`
    border-radius: 50%;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    color: ${({theme}) => theme.colors.primaryColor};
    background-color: ${({theme}) => theme.colors.primaryColor}26;
`;

export const AvatarInitials = styled(InitialsAvatarBase)`
    width: 3rem;
    height: 3rem;
    border: 2px solid ${({theme}) => theme.colors.primaryColor};
`;

export const CommentAvatar = styled(InitialsAvatarBase)`
    width: 2rem;
    height: 2rem;
    font-size: 0.75rem;
`;
