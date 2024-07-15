import { TagCard } from "shared/ui/cards/tagCard";
import { Flex } from "shared/ui/flex";
import { Typography, withTypographyContainer } from "shared/ui/typography";

const Title = withTypographyContainer(Typography);

export const OrderTags = () => {
    return (
        <>
            <Title mode="small">Теги</Title>
            <Flex $wrap="wrap" $gap="6px" $margin="0 0 10px 0">
                <TagCard name="День рождения" />
                <TagCard name="VIP" />
                <TagCard name="VIP" />
            </Flex>
        </>
    );
}