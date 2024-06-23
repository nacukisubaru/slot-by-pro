import { FC, ReactElement } from "react";
import { ProfileButton } from "../buttons/profileButton/profileButton";
import { Flex } from "../flex";
import { MenuListWrapper } from "./style";
import { IMenuItem } from "./menuItem";


interface IMenu {
    children: ReactElement<IMenuItem> | ReactElement<IMenuItem> [],
}

export const LeftMenu: FC<IMenu> = ({children}) => {
    return (
        <MenuListWrapper>
            <Flex $justify='space-between' $direction='column' $height='100%'>
                <Flex as="ul" $direction="column" $alignItems="center" $gap="8px" $padding="0">
                    {children}
                </Flex>
                <ProfileButton>A</ProfileButton>
            </Flex>
        </MenuListWrapper>
    );
}