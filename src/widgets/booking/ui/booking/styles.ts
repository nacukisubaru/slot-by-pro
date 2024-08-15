import styled, { css } from "styled-components";

export const GridContainer = styled.div`
    display: grid;
    grid-template-columns: minmax(50px, auto) minmax(50px, auto);
    width: 100vw;
    height: 100vh;

    @media only screen and (min-device-width : 768px) and (max-device-width : 768px) {
        grid-template-columns: minmax(50px, auto) minmax(50px, 360px);
    }

    @media only screen and (min-device-width : 820px) and (max-device-width : 820px) {
        grid-template-columns: minmax(50px, auto) minmax(50px, 360px);
    }

    @media (min-width: 1024px) {
        grid-template-columns: minmax(50px, auto) minmax(50px, 385px);
    }

    column-gap: 19px;
`;

export const Content = styled.div`
    overflow-y: auto;
    overflow-x: hidden;
    height: 75vh;
    padding-right: 15px;
`;

export const FlexContainer = styled.div<{$show: boolean}>`
    display: flex;
    flex-direction: column;
    height: 950px;
    gap: 8px;

    ${props => !props.$show && css`
        display: none;
    `}
`;

export const PanelContent = styled.div`
    height: 97vh;
`;