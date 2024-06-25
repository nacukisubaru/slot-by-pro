import styled from "styled-components";

interface Container {
    $left?: string
}

export const Container = styled.div<Container>`
    position: relative;
    left: ${props => props.$left || 'initial'};
    cursor: pointer;
`;

export const DayOfWeek = styled.div`
    text-transform: uppercase;
`;

export const DateText = styled.div`
    margin-right: auto;
`;