import { Order } from "entities/orders";
import { FC } from "react";
import { GuestsCard } from "./GuestCard";
import { GuestCardContainer } from "./styles";

interface GuestsCardsListProps {
    orders: Order[]
    showButton?: boolean
    buttonCallback?: (value: any) => void
}

export const GuestsCardsList: FC<GuestsCardsListProps> = ({ orders, showButton = true, buttonCallback }) => {
    return (
        <GuestCardContainer>
            {orders.map(order => {
                return <GuestsCard
                    id={order.id}
                    guestName={order.person.name}
                    guestVisit={{ visitStart: order.appointment.dt_visit_start, visitEnd: order.appointment.dt_visit_end }}
                    guestQuantity={order.participants_count}
                    showButton={showButton}
                    tables={order.appointment.resources.map((resource) => resource.name)}
                    buttonCallback={buttonCallback}
                />
            })}
        </GuestCardContainer>
    )
}