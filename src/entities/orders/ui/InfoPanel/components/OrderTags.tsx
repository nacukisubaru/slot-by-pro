import { selectTagsForOrderMap, selectTagsForPersonMap } from "entities/tags";
import { FC } from "react";
import { useAppSelector } from "shared/lib/store";
import { TagCard } from "shared/ui/cards/tagCard";
import { Flex } from "shared/ui/flex";
import { Typography, withTypographyContainer } from "shared/ui/typography";

const Title = withTypographyContainer(Typography);

interface OrderTagsProps {
    tags: string[],
    forOrder?: boolean
}

export const OrderTags: FC<OrderTagsProps> = ({tags = [], forOrder = false}) => {
    const tagsForOrder = useAppSelector(selectTagsForOrderMap);
    const tagsForPerson = useAppSelector(selectTagsForPersonMap);

    return (
        <>
            <Title mode="small">Теги</Title>
            <Flex $wrap="wrap" $gap="6px" $margin="0 0 10px 0">
                {tags.map(tag => {
                    let tagColor: string | undefined = '';
                    if (forOrder) {
                        tagColor = tagsForOrder.get(tag);
                    } else {
                        tagColor = tagsForPerson.get(tag);
                    }

                    return <TagCard key={tag} name={tag} border={tagColor} outputCloseButton={false} />;
                })}
            </Flex>
        </>
    );
}