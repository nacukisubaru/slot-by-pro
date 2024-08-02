import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { BasicCard } from "shared/ui/cards/basicCard";
import { Flex } from "shared/ui/flex";
import { BookIcon } from "shared/ui/icons/book";
import { Typography } from "shared/ui/typography";
import { CardContent, Container } from "./styles";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { useModal } from "shared/lib/modal";
import { usePerson } from "entities/person";

export const Header = () => {
    const { closeModal } = useModal();
    const { setOpenPersonBook, setSearchMode, isOpenPersonBook, searchMode } = usePerson();

    const showHidePersonBookHandler = () => {
        if (searchMode === "searchByName") {
            if (isOpenPersonBook) {
                setOpenPersonBook(false);
            } else {
                setOpenPersonBook(true);
            }    
         } else {
            setOpenPersonBook(true);
            setSearchMode("searchByName");
        }
    };

    return (
        <Container>
            <Container>
                <Flex $justify="space-between">
                    <ButtonOutlined color={"main"} onClick={showHidePersonBookHandler}>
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