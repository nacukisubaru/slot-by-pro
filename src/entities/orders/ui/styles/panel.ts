import { SECONDARY_BG_COLOR } from "shared/consts";
import styled from "styled-components";

export const Panel = styled.div`
    background: ${SECONDARY_BG_COLOR};
    height: auto;
    padding: 12px;
    padding-top: 16px;
    z-index: 0;

    display: flex;
    flex-direction: column;
`;