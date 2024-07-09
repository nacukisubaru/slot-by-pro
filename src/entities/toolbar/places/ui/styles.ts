import { SECONDARY_BG_COLOR } from "shared/consts";
import { MAIN_COLOR, TEXT_COLOR } from "shared/consts/styleValues";
import styled, { css } from "styled-components";

export const Container = styled.div`
    display: flex;
    gap: 10px;
    position: absolute;
    top: 25px;
    z-index: 1;
    left: 70px;
    padding: 5px;
    background: ${SECONDARY_BG_COLOR};
    border-radius: 17px;
`;

export const Button = styled.button<Button>`
    background: ${MAIN_COLOR};
    color: white;
    font-family: Open Sans;
    font-weight: 400;

    ${props => !props.$isSelected && css`
        background: transparent;
        color: ${TEXT_COLOR};
    `}
    
    padding: 10px 35px 10px 35px;
    border-radius: 17px;
`;