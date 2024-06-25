import { FREE_SLOT, MAIN_COLOR } from "shared/consts/styleValues";
import { styled, css } from "styled-components";

interface Button {
    $isOpen: boolean
    $isSelected: boolean
    color?: TColorSlot
}

export const Button = styled.button<Button>`
    background: ${props => props.$isSelected ? MAIN_COLOR : props.color || FREE_SLOT};
    height: 16px;
    border-radius: 5px;
    padding: 6px;
    font-size: 12px;
    font-weight: 600;
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    
    ${props => props.$isOpen &&
        css`
            padding: 0px 3px 0px 3px;
        `
    }
`;