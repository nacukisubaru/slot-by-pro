import { TabElementProps, TabsWrapperProps } from "shared/types/tabsTypes";
import styled, { css } from "styled-components";

export const TabElement = styled.div<TabElementProps>`
    padding: 10px;
    cursor: pointer;
    color: #666666;
    border-radius: 4px;
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    
    ${props => props.$isHighlighted && css`
        background: #D9D9D9;
        color: black;
    `}
`;

export const TabsWrapper = styled.div<TabsWrapperProps>`
    display: flex;
    gap: 5px;
    margin-bottom: ${props => props.$margin || '25px'};
    overflow-x: auto;
`;

export const TabsPanelContainer = styled.div`
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
`;