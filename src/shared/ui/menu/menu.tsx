import { FC, ReactElement } from 'react';
import {MenuList, MenuListWrapper} from './style';
import { IMenuItem } from './menuItem';
import { ProfileButton } from '../buttons/profileButton/profileButton';
import { Flex } from '../flex';

interface IMenu {
    children: ReactElement<IMenuItem> | ReactElement<IMenuItem> []
}

export const Menu: FC<IMenu> = ({children}) => {
    return (
        <MenuListWrapper>
            <Flex justify='space-between' direction='column' height='100%'>
                <MenuList>
                    {children}
                </MenuList>
                <ProfileButton>A</ProfileButton>
            </Flex>
        </MenuListWrapper>
    );
}