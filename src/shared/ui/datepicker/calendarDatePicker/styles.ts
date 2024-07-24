import styled, { css } from "styled-components";

interface CalendarWrapper {
    $isOpenCalendar?: boolean
}

export const CalendarWrapper = styled.div<CalendarWrapper>`
    visibility: hidden;
    opacity: 0;
    transition: opacity 0.30s ease-out;

    ${props => props.$isOpenCalendar && css`
        position: absolute;
        z-index: 2;
        visibility: visible;
        opacity: 1;
    `};
`;