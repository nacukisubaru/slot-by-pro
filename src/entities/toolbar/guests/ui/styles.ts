import styled from "styled-components";

export const Panel = styled.div`
    background: #e9e9e9;
    width: 420px;
    height: auto;
    /* width: 100%; */
    padding: 16px;
    @media only screen and (min-device-width : 768px) and (max-device-width : 1024px) {
        width: 270px;
    }

    @media only screen and (min-device-width : 240px) and (max-device-width : 540px) {
        width: 120px;
    }

    @media only screen and (min-device-width : 768px) and (max-device-width : 1024px) {
        width: 270px;
    }

    @media only screen 
    and (min-device-width : 768px) 
    and (max-device-width : 1024px) 
    and (orientation : landscape) {
        width: 238px;
    }

`;

export const GuestCardContainer = styled.div`
    overflow-y: auto;
    height: 100%;
`;

export const CardContent = styled.div`
    padding: 16px;
    color: black;
    margin-bottom: 15px;
`;

export const Title = styled.p`
    color: #000000;
    font-weight: 600;
    font-size: 14px;
    margin: 0;
`;

export const TimeContent = styled.p`
    color: #666666;
    font-weight: 500;
    font-size: 14px;
    line-height: 18px;
`;