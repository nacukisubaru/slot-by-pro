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
    showButton: boolean
    buttonCallback?: (value: any) => void
}