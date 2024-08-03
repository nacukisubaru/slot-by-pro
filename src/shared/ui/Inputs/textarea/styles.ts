import styled from "styled-components";
import { InputProps, sharedStyles } from "../Input";

export const TextareaField = styled.textarea<InputProps>`
   ${sharedStyles}
   padding-left: 12px;
   height: 73px;
   resize: none;
   padding-top: 8px;

    &:disabled {
        background-color: #8F9FF7;
        color: white;
        border-color: #8F9FF7;
    }
`;