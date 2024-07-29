import { ReactNode } from "react";

export type TVariant = "main" | "secondary" | "disabled" | "default";

export interface CardProps {
    $variant?: TVariant,
    $fitContent?: boolean,
    $isRoundedCorners?: boolean,
    $border?: string
}

export interface BasicCardProps {
    children: ReactNode,
    variant?: TVariant,
    fitContent?: boolean,
    isRoundedCorners?: boolean,
    border?: string
}