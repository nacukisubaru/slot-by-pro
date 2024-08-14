import { ReactNode } from "react";

export type TVariant = "main" | "secondary" | "disabled" | "default" | "info";

export interface CardProps {
    $variant?: TVariant,
    $fitContent?: boolean,
    $isRoundedCorners?: boolean,
    $border?: string
    $show?: boolean
}

export interface BasicCardProps {
    children: ReactNode,
    variant?: TVariant,
    fitContent?: boolean,
    isRoundedCorners?: boolean,
    border?: string,
    show?: boolean
    onClick?: () => void
}