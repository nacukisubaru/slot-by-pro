import { FREE_SLOT } from "shared/consts/styleValues";
import { styled, css } from "styled-components";

interface Button {
    $isOpen: boolean
    color?: TColorSlot
}

export const Button = styled.button<Button>`
    background: ${props => props.color || FREE_SLOT};
    height: 16px;
    border-radius: 5px;
    content-visibility: hidden;

    ${props => props.$isOpen &&
        css`
            content-visibility: visible;
            height: 16px;
            border-radius: 5px;
            padding: 0px 3px 0px 3px;
            font-size: 12px;
            font-weight: 600;
        `
    }
`;