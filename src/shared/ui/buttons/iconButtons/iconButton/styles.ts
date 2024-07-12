import { MAIN_COLOR } from "shared/consts/styleValues";
import {styled, css} from "styled-components";

interface Image {
    height?: string
}

interface Button {
    $primary?: boolean
    $padding?: string
    $background?: string
}

export const Button = styled.button<Button>`
    height: 40px;
    width: 40px;
    padding: ${props => props.$padding || '7px'};;
    border-radius: 100%;

    display: flex;
    justify-content: center;
    align-items: center;

    background-color: ${props => props.$background || 'transparent'};

    ${props =>
     props.$primary &&
    css`
         background-color: ${MAIN_COLOR};
         border: none;
    `};
`;

export const Image = styled.img<Image>`
    height: '15px';
`;