import { TEXT_COLOR } from "shared/consts";
import { styled, css } from "styled-components";

interface InputProps {
    height?: string
    width?: string
    padding?: string
    fontSize?: string
    $cursorPointer?: boolean
    $borderRadius?: string
    $isFullWidth?: boolean
}

const sharedStyles = css<InputProps>`
    border-width: 1px;
    border-radius: ${props => props.$borderRadius || '24px'};
    border: 1px solid white;
    font-size: ${props => props.fontSize || '14px'};
    height: ${props => props.height || '40px'};
    width: ${props => props.width || 'initial'};
    padding: ${props => props.padding || 'initial'};
    background: white;
    color: ${TEXT_COLOR};

    font-size: 16px;
    font-family: Open Sans;

    padding-left: 12px;
    
    ${props => props.$isFullWidth && css`
        width: 96%;
    `};
    
    ${props => props.$cursorPointer && css`
        cursor: pointer;
    `}

    &:focus {
        outline: none;
    }
`;

export const Input = styled.input<InputProps>`
   ${sharedStyles}
`;


export const Textarea = styled.textarea<InputProps>`
   ${sharedStyles}
`;

