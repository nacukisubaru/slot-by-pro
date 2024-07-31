import styled from "styled-components";

export const RowContainer = styled.div<{ columns: number }>`
    display: grid;
    grid-template-columns: ${({ columns }) => 
        `repeat(${columns - 1}, 1fr) 3fr`}; /* Все колонки 1fr, кроме последней 3fr */
    gap: 48px;
    padding: 16px 12px;
    min-width: 600px;
    margin-bottom: 16px;
`;

export const Container = styled.div`
`;

export const Cell = styled.div``;

export const Rows = styled.div`
    overflow-x: auto;
    height: 89vh;
`;