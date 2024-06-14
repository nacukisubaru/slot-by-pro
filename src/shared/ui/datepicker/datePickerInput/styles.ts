import styled from "styled-components";

interface Container {
    left?: string
}

export const DateInput = styled.input`
    border-width: 1px;
    border-radius: 5px;
    height: 29px;
    border: 1px solid #DDDDDD;
    font-size: 14px;
    width: 158px;

    &:focus {
        outline: none;
    }
`;

export const Container = styled.div<Container>`
    position: relative;
    left: ${props => props.left || 'initial'};
`;