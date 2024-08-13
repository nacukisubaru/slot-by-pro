import { Order } from "entities/orders/model/types";
import { FC, useEffect, useState } from "react";
import { formatTime } from "shared/lib/time";

export const OrderTime: FC<{order: Order}> = ({ order }) => {
    const [time, setTime] = useState('');

    useEffect(() => {
        const startTime = formatTime({time: order.dt_start});
        const endTime = formatTime({time: order.dt_end});
        if (startTime && endTime) {
           setTime(`${startTime.time} - ${endTime.time}`);
        }
    }, [order]);

    return (
        <div>{time}</div>
    );
}