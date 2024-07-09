import { ReactNode } from "react";

export interface TabsProps {
    children: ReactNode
    styles?: {tabwrapperMargin: string}
}

export interface TabProps {
    children: ReactNode
    onClick: (value: number | string) => void
    value: number | string
    currentTab: number | string
}

export interface TabsPanelProps {
    value: number | string
    state: number | string
    children: ReactNode
}

export interface TabElementProps {
    $isHighlighted?: boolean
}

export interface TabsWrapperProps {
    $margin?: string
}