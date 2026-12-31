import {useState} from 'react';
import styled from 'styled-components';
import {Image} from '@components/Image/index';
import {DEFAULT_AVATAR} from '@constants/avatars';

interface AvatarProps {
    src: string;
    size: string;
    alt: string;
}

const RoundImage = styled(Image)`
    flex-shrink: 0;
`;

const AvatarImage = ({src, size, alt}: AvatarProps) => {
    const [hasFailed, setHasFailed] = useState<boolean>(false);

    return (
        <RoundImage
            src={hasFailed ? DEFAULT_AVATAR : src}
            alt={alt}
            $width={size}
            $height={size}
            $borderRadius="50%"
            $objectFit="cover"
            onError={() => setHasFailed(true)}
        />
    );
};

// The key resets the failed state, so a new image is always tried.
export const Avatar = (props: AvatarProps) => <AvatarImage key={props.src} {...props} />;
