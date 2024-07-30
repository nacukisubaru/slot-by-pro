import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { BasicCard } from "shared/ui/cards/basicCard";
import { Flex } from "shared/ui/flex";
import { BookIcon } from "shared/ui/icons/book";
import { Typography } from "shared/ui/typography";
import { CardContent, Container } from "./styles";
import { useModal } from "shared/lib/modal";

export const Header = () => {
    const {closeModal} = useModal();
    return (
        <Container>
            <Container>
                <Flex $justify="space-between">
                    <Flex $gap="8px" $alignItems="center">
                        <BookIcon />
                        <Typography mode={"h2"} isMainColor={true} isBold={true}>Гости</Typography>
                    </Flex>
                    <CloseIconButton onClick={closeModal} />
                </Flex>
            </Container>
            <BasicCard fitContent={true}>
                <CardContent>
                    <Typography mode={"large"} isMainColor={true}>Новый гость</Typography>
                </CardContent>
            </BasicCard>
        </Container>
    );
}