import { MAIN_COLOR } from "shared/consts/styleValues";
import {styled, css} from "styled-components";

interface Image {
    height?: string
}

interface Button {
    $primary?: boolean
    padding?: string
}

export const Button = styled.button<Button>`
    height: 36px;
    width: 36px;
    padding: ${props => props.padding || '7px'};;

    ${props =>
     props.$primary &&
    css`
         background-color: ${MAIN_COLOR};
         border: none;
    `};
    border: 1px solid;
`;

export const Image = styled.img<Image>`
    height: ${props => props.height || '20px'};
`;