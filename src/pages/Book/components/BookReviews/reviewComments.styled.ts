import styled from 'styled-components';

export const CommentsPanel = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid ${({theme}) => theme.colors.borderColor};
`;

export const CommentList = styled.ul`
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    list-style: none;
    margin: 0;
    padding: 0;
`;

export const CommentListItem = styled.li`
    display: flex;
    gap: 0.75rem;
`;

export const CommentAvatar = styled.div`
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: bold;
    color: ${({theme}) => theme.colors.primaryColor};
    background-color: ${({theme}) => theme.colors.primaryColor}26;
`;

export const CommentBody = styled.div`
    flex: 1;
    min-width: 0;
`;
