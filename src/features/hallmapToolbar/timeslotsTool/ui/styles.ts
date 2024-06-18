import styled from "styled-components";

export const TimeslotsScroll = styled.div`
    overflow: scroll;
    display: flex;
    gap: 5px;
    padding: 33px 0px 0px 0;
    width: 600px;

    &::-webkit-scrollbar {
        width: 0px;
        background: transparent;
    }
`;