import { Header } from "widgets/header";
import { Container, Flex } from "./styles";
import { FC, ReactNode, useState } from "react";
import { Menu, MenuItem } from "shared/ui/menu";

import menuTableIcon from "shared/assets/icons/menu-table-icon-no-active.svg";
import menuListIcon from "shared/assets/icons/menu-list-icon-no-active.svg";
import menuLayersIcon from "shared/assets/icons/menu-layers-icon-no-active.svg";

import menuTableIconActive from "shared/assets/icons/menu-table-icon.svg";
import menuListIconActive from "shared/assets/icons/menu-list-icon.svg";
import menuLayersIconActive from "shared/assets/icons/menu-layers-icon.svg";

interface DashboardContainer {
    children: ReactNode
}

export const DashboardContainer: FC<DashboardContainer> = ({ children }) => {
    const [activeItem, setActiveLink] = useState<string>('');
    const setActive = (link: string) => {
        setActiveLink(link);
    }

    return (
        <Container>
            <Header />
            <Flex>
                <Menu>
                    <MenuItem onClick={setActive} current={activeItem} iconSrc={menuTableIcon} iconSrcActive={menuTableIconActive}
                        link="/test2" />
                    <MenuItem onClick={setActive} current={activeItem} iconSrc={menuListIcon} iconSrcActive={menuListIconActive} 
                        link="/test3"/>
                    <MenuItem onClick={setActive} current={activeItem} iconSrc={menuLayersIcon} iconSrcActive={menuLayersIconActive} 
                        link="/test4"/>
                </Menu>
                {children}
            </Flex>
        </Container>
    );
}