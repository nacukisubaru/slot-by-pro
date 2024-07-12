import styled from "styled-components";

export const TabContainer = styled.div`
    position: relative;
`;

export const TabCounter = styled.div<{$left?: string}>`
    position: absolute;
    top: 0px;
    left: ${props => props.$left || '105px'};
`;