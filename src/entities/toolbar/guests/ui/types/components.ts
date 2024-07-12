import { Order } from "entities/orders"
import { ReactNode } from "react"

export interface GuestVisit {
    visitStart: string
    visitEnd: string
}

export interface GuestsCardProps {
    id: number
    guestName: string
    guestVisit: GuestVisit
    guestQuantity: number
    tables: string[],
    showButton: boolean,
    buttonCallback?: (value: any) => void,
    select?: (selectedId: number) => void
}

export interface GuestsPanelProps {
    children: ReactNode
}

export interface GuestsCardsListProps {
    orders: Order[]
    showButton?: boolean
    buttonCallback?: (value: any) => void
    select?: (selectedId: number) => void
}