import { selectOrderId } from "entities/orders";
import { Order } from "entities/orders/model/types";
import { selectTagsForOrderMap } from "entities/tags";
import { FC } from "react";
import { MAIN_COLOR, SECONDARY_BG_COLOR } from "shared/consts";
import { useAppSelector } from "shared/lib/store";
import { TagCard } from "shared/ui/cards/tagCard";
import { Flex } from "shared/ui/flex";

export const OrderTags: FC<{ order: Order }> = ({ order }) => {
    const tagsForOrder = useAppSelector(selectTagsForOrderMap);
    const selectedOrderId = useAppSelector(selectOrderId);
    
    return (
        <Flex $gap="5px" $wrap="wrap" $cursor="pointer">
            {order.tags.map((tag, index) => {
                if (index > 3) { return; }
                return <TagCard
                    key={tag}
                    name={index === 3 ? `+${String(order.tags.length - 3)}` : tag}
                    background={index === 3 ? SECONDARY_BG_COLOR : 'none'}
                    border={ index !== 3 ? tagsForOrder.get(tag) : selectedOrderId === order.id ? MAIN_COLOR : 'none'}
                    outputCloseButton={false}
                    typographyProps={{
                        colorVariant: index === 3 && selectedOrderId !== order.id ? "main" : "default",
                        isBold: index === 3
                    }}
                />;
            })}
        </Flex>
    );
}