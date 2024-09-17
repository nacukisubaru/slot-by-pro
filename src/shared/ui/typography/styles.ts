import styled, { css } from "styled-components";
import { TypographyTextProps } from "./types";
import { FULL_SLOT, MAIN_TEXT_COLOR, TEXT_COLOR } from "shared/consts";

export const TypographyText = styled.p<TypographyTextProps>`
   font-family: "Open Sans", sans-serif;
    font-size: ${(props) => {
        switch (props.$mode) {
            case "small":
                return "14px";
            case "medium":
                return "16px";
            case "large":
                return "18px";
            case "h3":
                return "20px";
            case "h2":
                return "22px";
            case "h1":
                return "34px";
            default:
                return "16px";
        }
    }};

    font-weight: ${props => props.$isBold ? '600' : '400'};
    color: ${(props) => {
        switch (props.$colorVariant) {
            case "main":
                return MAIN_TEXT_COLOR;
            case "danger":
                return FULL_SLOT;
            case "white":
                return "white";
            case "default":
                return TEXT_COLOR;
            default:
                return TEXT_COLOR;
        }
    }};

    margin: 0;

    ${props => props.$truncate && css`
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    `}

    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
`;

export const TypographyContainer = styled.div<{ $marginBottom?: string }>`
    margin-bottom: ${props => props.$marginBottom || '6px'};
`;