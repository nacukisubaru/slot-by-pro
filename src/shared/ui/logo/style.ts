import { MAIN_COLOR } from "shared/consts/styleValues";
import styled from "styled-components";

export const LogoText = styled.p`
    font-family: "Fredoka", sans-serif;
    font-weight: 800;
    color: ${MAIN_COLOR};
    font-size: 24px;

    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
`;