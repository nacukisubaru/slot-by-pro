import { Panel } from "../styles/panel";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { OrderPersonInfo } from "./OrderPersonInfo";
import { OrderReservationInfo } from "./OrderReservationInfo";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonsContainer, TopButtonsContainer } from "../styles/content";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { Flex } from "shared/ui/flex";
import { useOrderInfo } from "./OrderProvider";
import { useEffect } from "react";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { PenIconButton } from "shared/ui/buttons/iconButtons/penButton";
import { useAppDispatch } from "shared/lib/store";
import { toStartVisitForOrder } from "../../../model/ordersThunk";

const Title = withTypographyContainer(Typography, '16px');

export const OrderInfoPanel = () => {

    const { isOpen, selectedId, toggleOpen } = useOrderInfo();

    useEffect(() => {
        if (selectedId) {
            //отправялем запрос на получение
        }
    }, [selectedId]);

    const dispatch = useAppDispatch();
    
    const accomodateGuests = async () => {
        if (selectedId) {
            await dispatch(toStartVisitForOrder({ id: selectedId }));
        } 
    }

    return (
        <Panel $isOpen={isOpen}>
            <TopButtonsContainer>
                <PenIconButton onClick={()=>{}} />
                <CloseIconButton onClick={toggleOpen}/>
            </TopButtonsContainer>

            <div>
                <Title mode="large" isMainColor={true}>Детали бронирования</Title>
                <OrderReservationInfo />
            </div>

            <div>
                <Title mode="large" isMainColor={true}>Контактная информация</ Title>
                <OrderPersonInfo />
            </div>
            
            <ButtonsContainer>
                <ButtonContained isFullWidth={true} onClick={accomodateGuests}>
                    Гости пришли
                </ButtonContained>
                <Flex $justify="space-between">
                    <ButtonOutlined color="danger">Отменить бронь</ButtonOutlined>
                    <ButtonOutlined color="main">В лист ожидания</ButtonOutlined>
                </Flex>
            </ButtonsContainer>
            
        </Panel>
    );
}