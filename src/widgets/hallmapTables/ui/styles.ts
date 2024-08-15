import styled from "styled-components";

export const HallmapWrapper = styled.div`
    position: relative;
    height: 86vh;

    @media only screen and (min-device-width: 768px) and (max-device-width: 1024px) and (orientation: landscape) {
        height: 80vh; 
    }

    @media only screen and (min-device-width : 1024px) and (max-device-width : 1366px) and (orientation: landscape) {
        height: 85vh; 
    }
  
    @media only screen and (min-device-width : 1024px) and (max-device-width : 1366px) and (orientation: portrait) {
        height: 89vh; 
    }

    @media only screen and (min-device-width : 820px) and (max-device-width : 1180px) and (orientation: landscape) {
        height: 80vh; 
    }
`;