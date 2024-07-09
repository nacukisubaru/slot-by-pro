import styled from "styled-components";

interface ButtonProps {
    $bgcolor?: string
    $color?: string
}

export const Button = styled.div<ButtonProps>`
    width: 32px;
    height: 32px;
    border-radius: 100%;
    background:  ${props => props.$bgcolor || "#FBA351"};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    color: ${props => props.$color || "black"};
    font-weight: 600;
`;