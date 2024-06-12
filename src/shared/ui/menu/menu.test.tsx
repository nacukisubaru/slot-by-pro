import { screen, render, fireEvent } from "@testing-library/react"
import { it, expect, describe } from 'vitest'

import { BrowserRouter } from "react-router-dom";
import { Menu } from "./menu";
import { MenuItem } from "./menuItem";

import menuTableIcon from "shared/assets/icons/menu-table-icon-no-active.svg";
import menuTableIconActive from "shared/assets/icons/menu-table-icon.svg";
import { MAIN_COLOR } from "shared/consts/styleValues";

describe('<Menu />', () => {
    it('should change path/route and color after click by button in menu', () => {
        render(
            <BrowserRouter>
                <Menu>
                    <MenuItem link={"/test"} iconSrc={menuTableIcon} iconSrcActive={menuTableIconActive} />
                </Menu>
            </BrowserRouter>
        );

        /* check image with table icon exist */
        const image = screen.getByRole("image");
        expect(image).toBeInTheDocument();
        expect(image.getAttribute('src')).equals(menuTableIcon);
    
        const menuItems = screen.queryAllByRole('menu-item');
        let menuButtons = screen.queryAllByRole('menu-icon-button');
        
        /* check menu button has no color */
        expect(menuButtons[0]).toBeInTheDocument();
        expect(menuButtons[0]).toHaveStyle(`background-color: ButtonFace`)

        fireEvent.click(menuItems[0]);

        /* check image with icon active exist after click on item menu*/
        expect(image.getAttribute('src')).equals(menuTableIconActive);
        
        /* check change path */
        expect(window.location.pathname).equals('/test');
        
        /* check menu button has main color ager click*/
        menuButtons = screen.queryAllByRole('menu-icon-button');
        expect(menuButtons[0]).toBeInTheDocument();
        expect(menuButtons[0]).toHaveStyle(`background-color: ${MAIN_COLOR}`)
    })
})