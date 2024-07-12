import { FC } from "react";
import { GuestCardContainer } from "../styles/card";
import { GuestsCard } from "./GuestCard";
import { GuestsCardsListProps } from "../types/components";

export const GuestsCardsList: FC<GuestsCardsListProps> = ({ orders, showButton = true, buttonCallback, select }) => {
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
                    select={select}
                />
            })}
        </GuestCardContainer>
    )
}