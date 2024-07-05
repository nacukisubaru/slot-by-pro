import styled, { css } from "styled-components";

export const Panel = styled.div`
    background: #e9e9e9;
    height: auto;
    padding: 16px;
    z-index: 0;

`;

export const GuestCardContainer = styled.div`
    overflow-y: auto;
    height: 100%;
`;

interface CardContentProps {
    $paddingBottom?: boolean 
}

export const CardContent = styled.div<CardContentProps>`
    padding: 16px;
    ${props => props.$paddingBottom && css`
        padding-bottom: 0;
    `}
    color: black;
    margin-bottom: 15px;
`;

export const Title = styled.p`
    color: #000000;
    font-weight: 600;
    font-size: 14px;
    margin: 0;
`;

export const TimeContent = styled.p`
    color: #666666;
    font-weight: 500;
    font-size: 14px;
    line-height: 18px;
`;