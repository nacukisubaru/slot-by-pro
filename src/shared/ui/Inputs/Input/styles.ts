import { styled, css } from "styled-components";

interface InputProps {
    height?: string
    width?: string
    padding?: string
    fontSize?: string
    $cursorPointer?: boolean
}

export const Input = styled.input<InputProps>`
    border-width: 1px;
    border-radius: 5px;
    border: 1px solid #DDDDDD;
    font-size: ${props => props.fontSize || '14px'};
    height: ${props => props.height || '29px'};
    width: ${props => props.width || 'initial'};
    padding: ${props => props.padding || 'initial'};
    
    ${props => props.$cursorPointer
        && css`
            cursor: pointer;
        `
    }

    &:focus {
        outline: none;
    }
`;