import {useState} from 'react';
import styled from 'styled-components';
import {Image} from '@components/Image/index';
import {DEFAULT_AVATAR} from '@constants/avatars';
import {getAvatarSrc} from '@helpers/getAvatarSrc';
import {IUser} from '@store/auth/interfaces';

interface AvatarProps {
    user: Pick<IUser, 'avatarKey' | 'avatarUrl' | 'fullName'>;
    size: string;
    alt?: string;
}

interface AvatarImageProps {
    src: string;
    size: string;
    alt: string;
}

const RoundImage = styled(Image)`
    flex-shrink: 0;
`;

const AvatarImage = ({src, size, alt}: AvatarImageProps) => {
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

export const Avatar = ({user, size, alt = user.fullName}: AvatarProps) => {
    const src = getAvatarSrc(user);

    // The key resets the failed state, so a new image is always tried.
    return <AvatarImage key={src} src={src} size={size} alt={alt} />;
};
