import { FC } from "react";
import { GuestCardContainer } from "../styles/card";
import { GuestsCard } from "./GuestCard";
import { GuestsCardsListProps } from "../types/components";

export const GuestsCardsList: FC<GuestsCardsListProps> = ({ orders, select }) => {
    return (
        <GuestCardContainer>
            {orders && orders.map(order => {
                return <GuestsCard
                    id={order.id}
                    key={order.id}
                    guestName={order.person.name}
                    guestVisit={{ visitStart: order.appointment?.dt_start, visitEnd: order.appointment?.dt_end }}
                    guestQuantity={order.participants_count}
                    tables={order.appointment.resources.map((resource) => resource.name)}
                    select={select}
                />
            })}
        </GuestCardContainer>
    )
}