import { selectOrderId } from "entities/orders";
import { Order } from "entities/orders/model/types";
import { FC } from "react";
import { MAIN_COLOR, SECONDARY_BG_COLOR } from "shared/consts";
import { useAppSelector } from "shared/lib/store";
import { TagCard } from "shared/ui/cards/tagCard";
import { Flex } from "shared/ui/flex";

export const OrderResources: FC<{
    order: Order,
}> = ({ order }) => {
    const selectedOrderId = useAppSelector(selectOrderId);

    return (
        <Flex $gap="5px" $wrap="wrap" $cursor="pointer">
            {order.appointment?.resources?.map((resource, index) => {
                if (index > 3) {return;}
                
                return <TagCard 
                    key={resource.id}
                    name={ index === 3 ? `+${String(order.appointment?.resources.length - 3)}` : resource.name}
                    background={SECONDARY_BG_COLOR}
                    outputCloseButton={false}
                    border={selectedOrderId === order.id ? MAIN_COLOR : ''}
                    typographyProps={{
                        colorVariant: index === 3 && selectedOrderId !== order.id ? "main" : "default",
                        isBold: index === 3
                    }}
                />;
            })}
        </Flex>
    );
}