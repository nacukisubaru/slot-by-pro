import { MAIN_COLOR } from "shared/consts/styleValues";
import {styled, css} from "styled-components";

export const Button = styled.button<{ $primary?: boolean; }>`
    height: 36px;
    width: 36px;

    ${props =>
     props.$primary &&
    css`
         background-color: ${MAIN_COLOR};
         border: none;
    `};

`;

export const Image = styled.img`
    height: 16px;
`;