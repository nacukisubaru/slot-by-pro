import styled from "styled-components";

export const TimeslotsScroll = styled.div`
    overflow: scroll;
    display: flex;
    gap: 5px;
    padding: 33px 0px 0px 0;
    scroll-behavior: smooth;


    &::-webkit-scrollbar {
        width: 0px;
        background: transparent;
    }
`;