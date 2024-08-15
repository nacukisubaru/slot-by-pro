import { Order } from "entities/orders/model/types";
import { FC } from "react";
import { SECONDARY_BG_COLOR } from "shared/consts";
import { TagCard } from "shared/ui/cards/tagCard";
import { Flex } from "shared/ui/flex";

export const OrderResources: FC<{order: Order}> = ({ order }) => {
  
    return (
        <Flex $gap="5px" $wrap="wrap">
            {order.appointment?.resources?.map(resource => {
                return <TagCard 
                    key={resource.id} 
                    name={resource.name}
                    background={SECONDARY_BG_COLOR}
                    outputCloseButton={false} 
                />;
            })}
        </Flex>
    );
}