import { screen, render, fireEvent } from "@testing-library/react"
import { it, expect, describe } from 'vitest'
import { MAIN_COLOR } from "shared/consts/styleValues";
import App from "app/App";

describe('<App />', () => {
    it('should change path/route and color after click by button in menu', () => {
        render(
            <App />
        );

    })
})