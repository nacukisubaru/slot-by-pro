import styled from "styled-components";

export const GridContainer = styled.div<{ columns: number }>`
    display: grid;
    /* grid-template-columns: minmax(50px, 1fr) minmax(50px, 1fr) minmax(50px, 3fr) ; */
    grid-template-columns: ${({ columns }) => 
        `repeat(${columns - 1}, 1fr) 3fr`}; /* Все колонки 1fr, кроме последней 3fr */
    gap: 48px;
    padding: 16px 12px;
`;