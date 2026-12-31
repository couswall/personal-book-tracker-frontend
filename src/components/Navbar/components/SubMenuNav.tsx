import {useDispatch, useSelector} from 'react-redux';
import {useNavigate} from 'react-router';
import {AppDispatch, RootState} from '@store/store';
import {SubMenuContainer} from '@components/Navbar/styles';
import {Icon, Button, Text, FlexContainer} from '@components/index';
import {logoutUser} from '@store/index';
import {publicRoutes} from '@routes/routes';
import {SUB_MENU, subMenuRoutes} from '@components/Navbar/constants';
import {SubMenuNavProps} from '@components/Navbar/components/interfaces';

export const SubMenuNav = ({isVisible, onClose, subMenuRef}: SubMenuNavProps) => {
    const {user} = useSelector((state: RootState) => state.auth);
    const dispatch: AppDispatch = useDispatch();
    const navigate = useNavigate();
    const name = user.fullName.split(' ')[0];
    const goTo = (route: string) => {
        onClose();
        navigate(route);
    };
    const onSignout = async () => {
        await dispatch(logoutUser());
        navigate(publicRoutes.login);
    };

    return (
        <SubMenuContainer
            $isVisible={isVisible}
            backgroundColorVariant="tertiary"
            boxShadowVariant="md"
            $border="1px solid"
            ref={subMenuRef}
        >
            <FlexContainer
                $padding="0.5rem 1rem"
                $flexDirection="column"
                $backgroundColor="inherit"
                $borderBottom="1px solid"
                $cursor="default"
            >
                <Text variant="muted" size="xs">
                    {SUB_MENU.WELCOME_BACK}
                </Text>
                <Text size="md" weight="semibold">
                    {name}
                </Text>
            </FlexContainer>

            <FlexContainer
                $flexDirection="column"
                $backgroundColor="inherit"
                $borderBottom="1px solid"
                $padding="0.25rem 0px"
            >
                {subMenuRoutes.map((item, index) => (
                    <Button
                        variant="ghost"
                        key={index}
                        $padding="0.5rem 1rem"
                        $justifyContent="flex-start"
                        $borderRadius="unset"
                        onClick={() => goTo(item.route)}
                        leftIcon={<Icon variant="text" className={item.iconClassName} />}
                    >
                        <Text $fontSize="0.875rem" $letterSpacing="1px" $cursor="pointer">
                            {item.label}
                        </Text>
                    </Button>
                ))}
            </FlexContainer>

            <Button
                variant="ghost"
                $margin="0.5rem 0px"
                $padding="0.5rem 1rem"
                $borderRadius="unset"
                $justifyContent="flex-start"
                onClick={onSignout}
                leftIcon={
                    <Icon variant="danger" className="fa-solid fa-arrow-right-from-bracket" />
                }
            >
                <Text variant="danger" $fontSize="0.875rem" $letterSpacing="1px" $cursor="pointer">
                    {SUB_MENU.LOGOUT}
                </Text>
            </Button>
        </SubMenuContainer>
    );
};
