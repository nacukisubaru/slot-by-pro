import styled from "styled-components";

export const Container = styled.div`
    display: grid;
    grid-template-columns: minmax(50px, auto) minmax(50px, auto);

    @media only screen and (min-device-width : 768px) and (max-device-width : 768px) {
        grid-template-columns: minmax(50px, auto) minmax(50px, 255px);
    }

    @media only screen and (min-device-width : 820px) and (max-device-width : 820px) {
        grid-template-columns: minmax(50px, auto) minmax(50px, 280px);
    }

    @media (min-width: 1024px) {
        grid-template-columns: minmax(50px, auto) minmax(50px, 345px);
    }

    column-gap: 19px;
`;

export const Content = styled.div`
    overflow-y: auto;
    overflow-x: hidden;
    height: 77vh;
`;