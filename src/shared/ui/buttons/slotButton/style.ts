import { FREE_SLOT, MAIN_COLOR } from "shared/consts/styleValues";
import { TColorSlot } from "shared/types/stylesTypes";
import { styled, css } from "styled-components";

interface Button {
    $isOpen: boolean
    $isSelected: boolean
    $color?: TColorSlot
}

export const Button = styled.button<Button>`
    background: ${props => props.$isSelected ? MAIN_COLOR : props.$color || FREE_SLOT};
    color: ${props => props.$isSelected ? 'white' : MAIN_COLOR};
    height: 22px;
    width: 22px;
    border-radius: 100%;
    padding: 6px;
    font-size: 12px;
    font-weight: 700;
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;

    display: flex;
    justify-content: center;
    align-items: center;
    
    ${props => props.$isOpen &&
        css`
            width: 65px;
            border-radius: 50px;
        `
    }
`;