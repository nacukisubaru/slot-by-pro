import styled from "styled-components";

export const Panel = styled.div`
    background: #F5F5F5;
    width: 420px;
    @media only screen and (min-device-width : 768px) and (max-device-width : 1024px) {
        width: 270px;
    }

    @media only screen and (min-device-width : 240px) and (max-device-width : 540px) {
        width: 120px;
    }
`;