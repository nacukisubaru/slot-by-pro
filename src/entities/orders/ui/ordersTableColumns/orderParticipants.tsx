import { Order } from "entities/orders/model/types";
import { FC } from "react";

export const OrderParticipants: FC<{order: Order}> = ({order}) => {
    return (
        <div>{order.participants_count}</div>
    );
}