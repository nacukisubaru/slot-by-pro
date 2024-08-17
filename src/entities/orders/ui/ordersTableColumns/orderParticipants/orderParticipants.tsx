import { Order } from "entities/orders/model/types";
import { FC } from "react";
import { Flex } from "shared/ui/flex";
import { GuestsIcon } from "shared/ui/icons/guests";
import { Typography } from "shared/ui/typography";
import { AlignSelf } from "./styles";

export const OrderParticipants: FC<{ order: Order }> = ({ order }) => {
    return (
        <Flex $gap="5px" $alignItems="center" $cursor="pointer">
            <GuestsIcon />
            <AlignSelf>
                <Typography>
                    {order.participants_count}
                </Typography>
            </AlignSelf>
        </Flex>
    );
}