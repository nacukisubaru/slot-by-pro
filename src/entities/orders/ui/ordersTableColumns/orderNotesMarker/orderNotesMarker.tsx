import { Order } from "entities/orders/model/types";
import { FC } from "react";
import { Flex } from "shared/ui/flex";
import { MessageIcon } from "shared/ui/icons/message";

export const OrderNotesMarker: FC<{ order: Order }> = ({ order }) => {
    return (
        <Flex $justify="flex-end" $cursor="pointer">
            {order.notes.length > 0 || order.person.notes.length > 0 && (
                <MessageIcon />
            )}
        </Flex>
    );
}