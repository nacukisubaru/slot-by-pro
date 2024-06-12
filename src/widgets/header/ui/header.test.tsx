import { screen, render } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { Header } from "./header";
import { BrowserRouter } from "react-router-dom";

describe('header', () => {
    it('should have elements', () => {
        render(
            <BrowserRouter>
                <Header />
            </BrowserRouter>
        )
        
        const button = screen.getByRole('button');
        const input = screen.getByRole('input-search');
        const logo = screen.getByRole('logo');

        expect(logo).toBeInTheDocument();
        expect(logo).toHaveTextContent('Matreshka');
        expect(input).toBeInTheDocument();
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent('Забронировать');
    })
})