import { FC, ReactElement } from 'react';
import {MenuList, MenuListWrapper} from './style';
import { IMenuItem } from './menuItem';

interface IMenu {
    children: ReactElement<IMenuItem> | ReactElement<IMenuItem> []
}

export const Menu: FC<IMenu> = ({children}) => {
    return (
        <MenuListWrapper>
            <MenuList>
                {children}
            </MenuList>
        </MenuListWrapper>
    );
}