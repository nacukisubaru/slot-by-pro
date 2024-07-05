import styled, { css } from "styled-components";

export const Container = styled.div`
    display: flex;
    gap: 10px;
    position: absolute;
    top: 25px;
    z-index: 1;
    left: 70px;
    padding: 11px 15px 11px 15px;
    background: #F5F5F5;
    border-radius: 6px;
`;

export const Button = styled.button<Button>`
    background: #D9D9D9;
    color: #000000;
    //TO DO скачать поставить шрифт
    /* font-family: Roboto; */
    font-weight: 400;

    ${props => !props.$isSelected && css`
        background: transparent;
        color: #666666;
    `}
    padding: 4px 20px 4px 20px;
    border-radius: 4px;
`;