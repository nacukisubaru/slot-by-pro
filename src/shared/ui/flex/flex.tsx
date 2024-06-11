import styled from "styled-components";

interface Flex {
    justify?: string
    direction?: string
    height?: string
}

export const Flex = styled.div<Flex>`
    display: flex;
    flex-direction: ${props => props.direction || 'row'};
    justify-content: ${props => props.justify || 'initial'};
    height: ${props => props.height || 'initial'};
`;