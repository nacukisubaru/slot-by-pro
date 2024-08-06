import styled from "styled-components";
import { InputProps, sharedStyles } from "../Input";
import { DISABLED_INPUT_COLOR } from "shared/consts";

export const TextareaField = styled.textarea<InputProps>`
   ${sharedStyles}
   padding-left: 12px;
   height: 73px;
   resize: none;
   padding-top: 8px;

    &:disabled {
        background-color: ${DISABLED_INPUT_COLOR};
        color: white;
        border-color: ${DISABLED_INPUT_COLOR};
    }
`;