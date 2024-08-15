import styled from "styled-components";
import { RowContainerProps } from "./types";

export const GridContainer = styled.div<RowContainerProps>`
    display: grid;
    grid-template-columns: ${props => {
        const columnSizes = Array(props.$columns).fill(`${props.$columnSize}fr`);

        props.$specificColumnSizes?.forEach(({ index, size }) => {
            if (index >= 1 && index <= props.$columns) {
                columnSizes[index - 1] = `${size}fr`;
            }
        });

        if (props.$trackSize) {
            columnSizes.push(`${props.$trackSize}fr`);
        }

        return columnSizes.join(' ');
    }};
    gap: 48px;
    padding: 16px 12px;
    min-width: 600px;
    margin-bottom: 16px;
`;

export const Container = styled.div`
`;

export const Cell = styled.div`
    width: 85%;
    @media (min-width: 1024px) {
        width: 100%;
    }

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;

export const Rows = styled.div`
    overflow: auto;
    height: 92vh;
`;

export const Card = styled.div`
    border-radius: 24px;
    background: #FFFFFF;
    cursor: pointer;
    padding: 0 16px;
    @media only screen and (min-device-width : 768px) and (max-device-width : 768px) {
        width: fit-content;
    }

    @media only screen and (min-device-width : 820px) and (max-device-width : 820px) {
        width: fit-content;
    }
`;