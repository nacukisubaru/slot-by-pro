import { TabElementProps } from "shared/types/tabsTypes";
import styled, { css } from "styled-components";

export const TabElement = styled.div<TabElementProps>`
    padding: 10px 20px 10px 20px;
    cursor: pointer;
    color: #666666;
    border-radius: 4px;
    ${props => props.$isHighlighted && css`
        background: #D9D9D9;
        color: black;
    `}
`;

export const TabsWrapper = styled.div`
    display: flex;
    gap: 5px;
    margin-bottom: 25px;
`;

