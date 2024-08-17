import { Order } from "entities/orders/model/types";
import { selectTagsForOrderMap } from "entities/tags";
import { FC } from "react";
import { useAppSelector } from "shared/lib/store";
import { TagCard } from "shared/ui/cards/tagCard";
import { Flex } from "shared/ui/flex";

export const OrderTags: FC<{order: Order}> = ({ order }) => {
    const tagsForOrder = useAppSelector(selectTagsForOrderMap);
    return (
        <Flex $gap="5px" $wrap="wrap" $cursor="pointer">
            {order.tags.map(tag => {
                return <TagCard key={tag} name={tag} border={tagsForOrder.get(tag)} outputCloseButton={false} />;
            })}
        </Flex>
    );
}