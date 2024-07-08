export interface GuestVisit {
    visitStart: string
    visitEnd: string
}

export interface GuestsCardProps {
    id: number
    guestName: string
    guestVisit: GuestVisit
    guestQuantity: number
    tableName: string,
    showButton: boolean
    buttonCallback?: (value: any) => void
}