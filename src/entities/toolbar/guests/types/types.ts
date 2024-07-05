export interface GuestVisit {
    visitStart: string
    visitEnd: string
}

export interface GuestsCardProps {
    guestName: string
    guestVisit: GuestVisit
    guestQuantity: number
    tableName: string,
    showButton: boolean
}