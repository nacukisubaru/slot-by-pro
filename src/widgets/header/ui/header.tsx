import { Search } from "features/searchTables";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { Logo } from "shared/ui/logo";
import { Wrapper } from "./styles";
import { Menu, MenuItem } from "shared/ui/menu";
import { ProfileButton } from "shared/ui/buttons/profileButton/profileButton";
import { Flex } from "shared/ui/flex";

import styled from "styled-components";

import menuTableIcon from "shared/assets/icons/menu-table-icon-no-active.svg";
import menuListIcon from "shared/assets/icons/menu-list-icon-no-active.svg";
import menuLayersIcon from "shared/assets/icons/menu-layers-icon-no-active.svg";

import menuTableIconActive from "shared/assets/icons/menu-table-icon.svg";
import menuListIconActive from "shared/assets/icons/menu-list-icon.svg";
import menuLayersIconActive from "shared/assets/icons/menu-layers-icon.svg";

export const Header = () => {
    const ItemSearch = styled.div`
        margin-right: auto;
        display: flex;
        gap: 15px;
        flex-basis: 60%;
    `;

    return (
        <Wrapper>
            <Logo />
            <ItemSearch>
                <Menu>
                    <MenuItem iconSrc={menuTableIcon} iconSrcActive={menuTableIconActive}
                        link="/" />
                    <MenuItem iconSrc={menuListIcon} iconSrcActive={menuListIconActive}
                        iconButtonStyles={{ iconHeight: '17px', paddingButton: '9px 6px' }}
                        link="/reservations" />
                    <MenuItem iconSrc={menuLayersIcon} iconSrcActive={menuLayersIconActive}
                        link="/applications" />
                </Menu>
                <Search />
            </ItemSearch>
            <Flex gap="18px" height="41px">
                <ButtonContained>Забронировать</ButtonContained>
                <ProfileButton>A</ProfileButton>
            </Flex>
        </Wrapper>
    );
}