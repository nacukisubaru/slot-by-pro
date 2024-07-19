import { SECONDARY_BG_COLOR } from "shared/consts";
import styled, { css } from "styled-components";

export const PanelStyles = styled.div<{$isOpen: boolean }>`
    background: ${SECONDARY_BG_COLOR};
    height: auto;
    padding: 12px;
    padding-top: 16px;
    z-index: 0;

    display: flex;
    flex-direction: column;

    ${props => !props.$isOpen && css`
        display: none;
    `}
`;