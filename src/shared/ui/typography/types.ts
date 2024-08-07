import { ReactNode } from "react";

export interface TypographyProps {
    mode?: TMode,
    isBold?: boolean,
    colorVariant?: TColorVariant
    children: ReactNode,
    truncate?: boolean
}

export interface TypographyTextProps {
    $mode?: TMode,
    $isBold?: boolean
    $colorVariant?: TColorVariant
    $truncate?: boolean
}

export type TMode = "small" | "medium" | "large" | "h3" | "h2" | "h1";
export type TColorVariant = "white" | "main" | "danger" | "default";