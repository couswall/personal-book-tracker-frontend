import {AvatarImage, AvatarProps} from '@components/Avatar/AvatarImage';

// The key resets the failed state, so a new image is always tried.
export const Avatar = (props: AvatarProps) => <AvatarImage key={props.src} {...props} />;
