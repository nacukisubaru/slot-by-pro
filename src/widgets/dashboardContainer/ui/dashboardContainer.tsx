import { Header } from "widgets/header";
import { Container } from "./styles";
import { FC, ReactNode, useState } from "react";
import { Menu, MenuItem } from "shared/ui/menu";

import menuTableIcon from "shared/assets/icons/menu-table-icon-no-active.svg";
import menuListIcon from "shared/assets/icons/menu-list-icon-no-active.svg";
import menuLayersIcon from "shared/assets/icons/menu-layers-icon-no-active.svg";

import menuTableIconActive from "shared/assets/icons/menu-table-icon.svg";
import menuListIconActive from "shared/assets/icons/menu-list-icon.svg";
import menuLayersIconActive from "shared/assets/icons/menu-layers-icon.svg";
import { ProfileButton } from "shared/ui/buttons/profileButton/profileButton";
import { Flex } from "shared/ui/flex";

interface DashboardContainer {
    children: ReactNode
}

export const DashboardContainer: FC<DashboardContainer> = ({ children }) => {
    return (
        <Container>
            <Header />
                <Flex>
                    <Menu>
                        <MenuItem iconSrc={menuTableIcon} iconSrcActive={menuTableIconActive}
                            link="/" />
                        <MenuItem iconSrc={menuListIcon} iconSrcActive={menuListIconActive} 
                            link="/reservations"/>
                        <MenuItem iconSrc={menuLayersIcon} iconSrcActive={menuLayersIconActive} 
                            link="/applications"/>
                    </Menu>
                    {children}
                </Flex>

        </Container>
    );
}