import styled from 'styled-components';
import {FlexContainer} from '@components/index';

export const CommentsPanel = styled(FlexContainer)`
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid ${({theme}) => theme.colors.borderColor};
`;

export const CommentList = styled(FlexContainer).attrs({as: 'ul'})`
    list-style: none;
    margin: 0;
    padding: 0;
`;

export const CommentListItem = styled.li`
    display: flex;
    gap: 0.75rem;
`;

export const CommentBody = styled.div`
    flex: 1;
    min-width: 0;
`;
