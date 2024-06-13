import { screen, render, fireEvent } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { Header } from "./header";
import { BrowserRouter } from "react-router-dom";

describe('<Header />', () => {
    it('should have content and elements', () => {
        render(
            <BrowserRouter>
                <Header />
            </BrowserRouter>
        )
        
        const button = screen.getByRole('button-contained');
        const input = screen.getByRole('input-search');
        const logo = screen.getByRole('logo');

        expect(logo).toBeInTheDocument();
        expect(logo).toHaveTextContent('Matreshka');
        expect(input).toBeInTheDocument();
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent('Забронировать');
    })

    it('should have menu with three links and shoud work router', () => {
        render(
            <BrowserRouter>
                <Header />
            </BrowserRouter>
        );
        
        const menuItems = screen.queryAllByRole('menu-item');
        expect(menuItems.length).equals(3);
        
        const arrayLinks = [
            '/',
            '/reservations',
            '/applications'
        ];

        for (const inc in menuItems) {
            const currentItem = menuItems[inc];
            expect(currentItem).toBeInTheDocument();
            expect(currentItem).toHaveAttribute('href', arrayLinks[inc]);
            fireEvent.click(currentItem);
            expect(window.location.pathname).equals(arrayLinks[inc]);
        }
    })
})