import { screen, render } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { DashboardContainer } from "./dashboardContainer"
import { BrowserRouter } from "react-router-dom"

describe('<DashboardContainer />', () => {
    it('should output children element', () => {
        render(
            <BrowserRouter>
                <DashboardContainer>
                    <div>test</div>
                </DashboardContainer>
            </BrowserRouter>
        );
        
        const childrenElement = screen.getByText('test');
        expect(childrenElement).toBeInTheDocument();
    })
})