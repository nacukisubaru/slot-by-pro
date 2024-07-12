import styled, { css } from "styled-components";
import { CardContentProps } from "../types/styles";

export const GuestCardContainer = styled.div`
    overflow-y: auto;
    height: 70vh;
`;

export const CardContent = styled.div<CardContentProps>`
    padding: 12px 16px;
    ${props => props.$paddingBottom && css`
        padding-bottom: 0;
    `}
    margin-bottom: 16px;
    color: black;
`;

export const CardInfo = styled.div`
    display: flex;
    justify-content: space-between;
    padding-bottom: 10px;
    gap: 70px;
`;

export const Title = styled.div`
    color: #000000;
    font-weight: 600;
    font-size: 18px;
    margin: 0;
    line-height: 21.6px;
    padding-bottom: 10px;
    cursor: pointer;
`;

export const TimeContent = styled.div`
    display: flex;
    align-items: center;
    gap: 7px;
    color: #666666;
    font-weight: 500;
    font-size: 14px;
    line-height: 18px;
`;

export const TimeText = styled.div`
    font-size: 16px;
    color: #060913;
    font-weight: 400;
    line-height: 19.2px;
`;

export const Icon = styled.div`
    position: relative;
    top: 1px;
`;

export const TablesList = styled.div`
    display: flex;
    gap: 5px;
    flex-basis: 70px;
    flex-wrap: wrap;
`;