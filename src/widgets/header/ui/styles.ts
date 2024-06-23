import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 50px;
    margin-top: -4px;
    margin: 0 10px;


    @media only screen and (min-device-width : 768px) and (max-device-width : 820px) and (orientation : portrait) {
        gap: 15px;
    }
    
    @media only screen and (min-device-width : 1024px) and (max-device-width : 1024px) and (orientation : landscape) {
        gap: 15px;
    }
`;

export const MenuContainer = styled.div`
    margin-right: auto;
    display: flex;
    gap: 15px;
    flex-basis: 60%;
`;