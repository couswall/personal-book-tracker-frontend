import {useId} from 'react';
import {BaseContainer, FlexContainer, Text, TitleH4} from '@components/index';
import {IProfileSectionProps} from '@pages/Profile/profile.interfaces';

export const ProfileSection = ({title, description, children}: IProfileSectionProps) => {
    const titleId = useId();

    return (
        <FlexContainer
            as="section"
            aria-labelledby={titleId}
            $flexDirection="column"
            $gap="1.5rem"
            $padding="1.5rem"
            $border="1px solid"
            $borderRadius="0.75rem"
            backgroundColorVariant="secondary"
        >
            <BaseContainer $backgroundColor="transparent">
                <TitleH4 as="h2" id={titleId}>
                    {title}
                </TitleH4>
                <Text size="sm" variant="muted">
                    {description}
                </Text>
            </BaseContainer>
            {children}
        </FlexContainer>
    );
};
