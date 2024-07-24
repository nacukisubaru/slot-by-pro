import { styled, css } from "styled-components";

interface InputProps {
    $height?: string
    $width?: string
    $padding?: string
    $fontSize?: string
    $cursorPointer?: boolean
    $borderRadius?: string
}

export const Input = styled.input<InputProps>`
    border-width: 1px;
    border-radius: ${props => props.$borderRadius || '5px'};
    border: 1px solid white;
    font-size: ${props => props.$fontSize || '14px'};
    height: ${props => props.$height || '29px'};
    width: ${props => props.$width || 'initial'};
    padding: ${props => props.$padding || 'initial'};
    background: white;
    
    ${props => props.$cursorPointer
        && css`
            cursor: pointer;
        `
    }

    &:focus {
        outline: none;
    }
`;