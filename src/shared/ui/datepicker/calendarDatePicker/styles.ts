import styled, { css } from "styled-components";

interface CalendarWrapper {
    $isOpenCalendar?: boolean
}

export const CalendarWrapper = styled.div<CalendarWrapper>`
    display: 'none';
    opacity: 0;
    transition: opacity 0.30s ease-out;

    ${props => props.$isOpenCalendar && css`
        display: 'block';
        opacity: 1;
    `};
`;