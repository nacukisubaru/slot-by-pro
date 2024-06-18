import { styled, css } from "styled-components";

interface Button {
    $isOpen: boolean
}

export const Button = styled.button<Button>`
    background: #80ED76;
    height: 16px;
    border-radius: 5px;
    content-visibility: hidden;

    ${props => props.$isOpen &&
        css`
            background: #80ED76;
            content-visibility: visible;
            height: 16px;
            border-radius: 5px;
            padding: 0px 3px 0px 3px;
            font-size: 12px;
            font-weight: 600;
        `
    }
`;