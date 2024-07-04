import { Order } from "entities/orders";
import { FC } from "react";
import { GuestsCard } from "./GuestCard";

interface GuestsCardsListProps {
    orders: Order[]
}

export const GuestsCardsList: FC<GuestsCardsListProps> = ({ orders }) => {
    return (
        <>
            {orders.map(order => {
                return (
                    <>
                        {order.appointment.resources.map((resource) => {
                            return <GuestsCard
                                guestName={order.person.name}
                                guestVisit={{ visitStart: order.appointment.dt_visit_start, visitEnd: order.appointment.dt_visit_end }}
                                guestQuantity={order.participants_count}
                                tableName={resource.name}
                            />
                        })}
                    </>
                )
            })}
        </>
    )
}