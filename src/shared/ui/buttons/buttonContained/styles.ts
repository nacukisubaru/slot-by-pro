import { MAIN_COLOR } from "shared/consts/styleValues";
import styled from "styled-components";

export const Button = styled.button`
    background-color: ${MAIN_COLOR};
    color: white;
    border-radius: 2px;
    padding: 8px 30px;

    &:hover {
        background-color: #5733bf;
    }
`;