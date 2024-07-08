import { FREE_SLOT, MAIN_COLOR } from "shared/consts/styleValues";
import { styled, css } from "styled-components";

interface Button {
    $isOpen: boolean
    $isSelected: boolean
    color?: TColorSlot
}

export const Button = styled.button<Button>`
    background: ${props => props.$isSelected ? MAIN_COLOR : props.color || FREE_SLOT};
    height: 22px;
    width: 22px;
    border-radius: 100%;
    padding: 6px;
    font-size: 12px;
    font-weight: 600;
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;

    display: flex;
    justify-content: center;
    align-items: center;

    /* color: ${MAIN_COLOR}; */
    
    ${props => props.$isOpen &&
        css`
            /* padding: 0px 3px 0px 3px; */
            width: 65px;
            border-radius: 50px;
        `
    }
`;