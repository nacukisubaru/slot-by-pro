import { DANGER_COLOR, MAIN_COLOR, SHADOW_COLOR, TEXT_COLOR } from "shared/consts/styleValues";
import { TColorText } from "shared/types";
import styled, { css } from "styled-components";

interface Button {
    $isFullWidth?: boolean
    $color?: TColorText
}

const getColor = (type: TColorText = 'default') => {
    switch (type) {
        case "main":
            return MAIN_COLOR;
        case "danger":
            return DANGER_COLOR;
        case "default":
            return TEXT_COLOR;
        default:
            return TEXT_COLOR;
    }
};

export const Button = styled.button<Button>`
    color: ${props => getColor(props.$color)};
    padding: 8px 0;
    border-radius: 48px;
    background-color: transparent;

    ${props => props.$isFullWidth && css`
        width: 100%;
    `}

    border: 1px solid ${props => getColor(props.$color)};
    border-radius: 24px;
    padding: 8px;

    transition: background-color 0.3s ease, border-color 0.3s ease;

    &:hover {
        background-color: rgba(87, 124, 240, 0.1);
        border-color: ${props => getColor(props.$color)};
        box-shadow:  0 0 5px ${SHADOW_COLOR};
    }
`;