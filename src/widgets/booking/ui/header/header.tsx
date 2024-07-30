import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { BasicCard } from "shared/ui/cards/basicCard";
import { Flex } from "shared/ui/flex";
import { BookIcon } from "shared/ui/icons/book";
import { Typography } from "shared/ui/typography";
import { CardContent, Container } from "./styles";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { useModal } from "shared/lib/modal";
import { useCard } from "shared/lib/basicCard";

export const Header = () => {
    const {closeModal} = useModal();
    const {isCardVisible, showCard, hideCard} = useCard();

    const showHideCardHandler = () => {
        if (isCardVisible) {
            hideCard();
        } else {
            showCard();
        }
    }

    return (
        <Container>
            <Container>
                <Flex $justify="space-between">
                    <ButtonOutlined color={"main"} onClick={showHideCardHandler}>
                        <Flex $gap="8px" $alignItems="center" $cursor="pointer">
                            <BookIcon />
                            <Typography mode={"h2"} isMainColor={true} isBold={true}>Гости</Typography>
                        </Flex>
                    </ButtonOutlined>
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