import { Order } from "entities/orders/model/types";
import { FC, useEffect, useState } from "react";
import { formatTime } from "shared/lib/time";
import { Flex } from "shared/ui/flex";
import { TimeIcon } from "shared/ui/icons/time";
import { AlignSelf } from "./styles";
import { Typography } from "shared/ui/typography";

export const OrderTime: FC<{ order: Order }> = ({ order }) => {
    const [time, setTime] = useState('');

    useEffect(() => {
        const startTime = formatTime({ time: order.dt_start });
        const endTime = formatTime({ time: order.dt_end });
        if (startTime && endTime) {
            setTime(`${startTime.time} - ${endTime.time}`);
        }
    }, [order]);

    return (
        <Flex $gap="5px" $cursor="pointer">
            <TimeIcon />
            <AlignSelf>
                <Typography>
                    {time}
                </Typography>
            </AlignSelf>
        </Flex>
    );
}