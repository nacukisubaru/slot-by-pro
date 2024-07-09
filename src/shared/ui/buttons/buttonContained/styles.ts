import { MAIN_COLOR, MAIN_HOVER_COLOR } from "shared/consts/styleValues";
import styled, { css } from "styled-components";

interface Button {
    $isFullWidth?: boolean
}

export const Button = styled.button<Button>`
    background-color: ${MAIN_COLOR};
    color: white;
    padding: 8px 30px;
    border-radius: 48px;

    ${props => props.$isFullWidth && css`
        width: 100%;
    `}

    &:hover {
        background-color: ${MAIN_HOVER_COLOR};
    }
`;