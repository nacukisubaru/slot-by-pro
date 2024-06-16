import {styled, css} from "styled-components";

interface Container {
    left?: string
}

interface CalendarWrapper {
    $isOpenCalendar?: boolean
}

export const DateInput = styled.input`
    border-width: 1px;
    border-radius: 5px;
    height: 29px;
    border: 1px solid #DDDDDD;
    font-size: 14px;
    width: 190px;

    &:focus {
        outline: none;
    }
`;

export const Container = styled.div<Container>`
    position: relative;
    left: ${props => props.left || 'initial'};
    cursor: pointer;
`;

export const DayOfWeek = styled.div`
    text-transform: uppercase;
`;

export const DateText = styled.div`
    margin-right: auto;
`;

export const CalendarWrapper = styled.div<CalendarWrapper>`
    display: 'none';
    opacity: 0;
    transition: opacity 0.30s ease-out;

    ${props => props.$isOpenCalendar && css`
        display: 'block';
        opacity: 1;
    `};
`;