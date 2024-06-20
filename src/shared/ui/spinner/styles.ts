import { MAIN_COLOR } from "shared/consts/styleValues";
import styled from "styled-components";

export const SpinnerCircle = styled.div`
  border: 6px solid #d4c9f6;
    border-top: 6px ${MAIN_COLOR} solid;
    border-radius: 50%;
    height: 33px;
    width: 33px;
    animation: spin 2s linear infinite;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }

    100% {
      transform: rotate(360deg);
    }
  }
`;

export const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 1100px;
`;