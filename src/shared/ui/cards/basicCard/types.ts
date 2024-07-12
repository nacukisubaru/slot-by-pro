import { ReactNode } from "react";

export type TVariant = "main" | "disabled" | "default";

export interface CardProps {
    $variant?: TVariant,
    $fitContent?: boolean
}

export interface BasicCardProps {
    children: ReactNode,
    variant?: TVariant,
    fitContent?: boolean
}