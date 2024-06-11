import { MAIN_COLOR } from "shared/consts/styleValues";
import {styled, css} from "styled-components";

export const Button = styled.button<{ $primary?: boolean; }>`
    border-radius: 4px;
    height: 32px;
    width: 33px;

    &:hover {
        border: 2px solid ${MAIN_COLOR};
    }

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