import { ReactNode } from "react";

export interface TypographyProps {
    mode?: TMode,
    isBold?: boolean,
    isMainColor?: boolean,
    children: ReactNode,
    truncate?: boolean
}

export interface TypographyTextProps {
    $mode?: TMode,
    $isBold?: boolean
    $isMainColor?: boolean
    $truncate?: boolean
}

export type TMode = "small" | "medium" | "large" | "h3" | "h2" | "h1";