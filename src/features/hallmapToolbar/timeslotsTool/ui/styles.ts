import styled from "styled-components";

export const TimeslotsScroll = styled.div`
    overflow: scroll;
    display: flex;
    gap: 5px;
    padding: 33px 0px 0px 0;
    scroll-behavior: smooth;

    /* @media (min-width: 800px) {
        max-width: 380px;
    } */

    @media (min-width: 1200px) {
        max-width: 1100px;
    }

    &::-webkit-scrollbar {
        width: 0px;
        background: transparent;
    }
`;