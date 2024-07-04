import styled from "styled-components";

interface ButtonProps {
    $color?: string
}

export const Button = styled.div<ButtonProps>`
    width: 37px;
    height: 37px;
    border-radius: 100%;
    background:  ${props => props.$color || "#FBA351"};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: black;
`;