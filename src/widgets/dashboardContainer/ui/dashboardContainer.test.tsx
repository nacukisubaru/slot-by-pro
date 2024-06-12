import { screen, render, fireEvent } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { DashboardContainer } from "./dashboardContainer"
import { BrowserRouter } from "react-router-dom"

describe('<DashboardContainer />', () => {
    it('should have menu with content and children element', () => {
        render(
            <BrowserRouter>
                <DashboardContainer>
                    <div>test</div>
                </DashboardContainer>
            </BrowserRouter>
        );
        
        const menuItems = screen.queryAllByRole('menu-item');
        expect(menuItems.length).equals(3);
        
        const arrayPaths = [
            '/',
            '/reservations',
            '/applications'
        ];

        for (let inc in menuItems) {
            let currentItem = menuItems[inc];
            fireEvent.click(currentItem);
            expect(window.location.pathname).equals(arrayPaths[inc]);
        }

        const childrenElement = screen.getByText('test');
        expect(childrenElement).toBeInTheDocument();
    })
})