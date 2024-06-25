import { screen, render } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { DashboardContainer } from "./dashboardContainer"
import { BrowserRouter } from "react-router-dom"
import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "entities/user/auth";
import { Provider } from "react-redux";

const makeStore = () => configureStore({
    reducer: {
        authReducer,
    }
});
const store = makeStore();

describe('<DashboardContainer />', () => {
    it('should output children element', () => {
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <DashboardContainer>
                        <div>test</div>
                    </DashboardContainer>
                </BrowserRouter>
            </Provider>
        );
        
        const childrenElement = screen.getByText('test');
        expect(childrenElement).toBeInTheDocument();
    })
})