import styled from "styled-components";

export const NotesContainer = styled.div`
	display: flex;
    position: relative;
    min-width: 24px;

    &:hover {
        & > div {
            opacity: 1;
            visibility: visible;
        }
    }
`;

export const NotesTooltip = styled.div`
	position: absolute;
    padding: 12px;
    right: -10px;
    bottom: 36px;
    background: rgba(161, 170, 198, 1);
    border-radius: 24px;
    color: #fff;
    max-width: 250px;
    min-width: 24px;
    width: max-content;
    opacity: 0;
    visibility: hidden;
    transition-duration: .1s;
`;