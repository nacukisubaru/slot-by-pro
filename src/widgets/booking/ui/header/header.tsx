import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { BasicCard } from "shared/ui/cards/basicCard";
import { Flex } from "shared/ui/flex";
import { BookIcon, BookWhiteIcon } from "shared/ui/icons/book";
import { Typography } from "shared/ui/typography";
import { CardContent, Container } from "./styles";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { useModal } from "shared/lib/modal";
import { getPersons, selectFilter, usePerson } from "entities/person";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { resetBookingData, selectOrderDetail, useOrderInfo } from "entities/orders";
import { useEffect, useState } from "react";

export const Header = () => {
    const { closeModal } = useModal();
    const { setOpenPersonBook, setSearchMode, isOpenPersonBook, searchMode } = usePerson();
    const { close } = useOrderInfo();
    const dispatch = useAppDispatch();
    const filter = useAppSelector(selectFilter);
    const [headerTitle, setHeaderTitle] = useState('Новое бронирование');
    const orderDetail = useAppSelector(selectOrderDetail);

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

        dispatch(getPersons({ ...filter, search: '' }));
    };

    const closeBooking = () => {
        closeModal();
        close();
        dispatch(resetBookingData());
    }

    useEffect(() => {
        if (orderDetail) {
           setHeaderTitle(orderDetail.id.toString());
        }
    }, [orderDetail]);

    return (
        <Container>
            <Container>
                <Flex $justify="space-between">
                    {!isOpenPersonBook || searchMode === "searchByPhone" ? (
                        <ButtonOutlined color={"main"} onClick={showHidePersonBookHandler}>
                            <Flex $gap="8px" $alignItems="center" $cursor="pointer">
                                <BookIcon />
                                <Typography mode={"h2"} colorVariant={"main"} isBold={true}>Гости</Typography>
                            </Flex>
                        </ButtonOutlined>
                    ) : isOpenPersonBook && searchMode === "searchByName" && (
                        <ButtonContained color={"main"} onClick={showHidePersonBookHandler}>
                            <Flex $gap="8px" $alignItems="center" $cursor="pointer">
                                <BookWhiteIcon />
                                <Typography mode={"h2"} colorVariant={"white"} isBold={true}>Гости</Typography>
                            </Flex>
                        </ButtonContained>
                    )}
                    <CloseIconButton onClick={closeBooking} />
                </Flex>
            </Container>
            <BasicCard fitContent={true}>
                <CardContent>
                    <Typography mode={"large"} colorVariant={"main"}>{headerTitle}</Typography>
                </CardContent>
            </BasicCard>
        </Container>
    );
}