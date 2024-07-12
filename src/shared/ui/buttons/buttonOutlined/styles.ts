import { DANGER_COLOR, MAIN_COLOR, MAIN_HOVER_COLOR, TEXT_COLOR } from "shared/consts/styleValues";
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

    ${props => props.$isFullWidth && css`
        width: 100%;
    `}
`;