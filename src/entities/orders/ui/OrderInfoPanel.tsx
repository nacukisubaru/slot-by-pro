import { Panel } from "./styles/panel";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { OrderPersonInfo } from "./OrderPersonInfo";
import { OrderReservationInfo } from "./OrderReservationInfo";
import { ButtonContained } from "shared/ui/buttons/buttonContained";
import { ButtonsContainer } from "./styles/content";
import { ButtonOutlined } from "shared/ui/buttons/buttonOutlined";
import { Flex } from "shared/ui/flex";

const Title = withTypographyContainer(Typography, '16px');

export const OrderInfoPanel = () => {
    return (
        <Panel>
            <Title mode="large" isBold={true}>Информация о бронировании</ Title>
            <Title mode="large" isMainColor={true}>Контактная информация</ Title>
            <OrderPersonInfo />
            
            <Title mode="large" isMainColor={true}>Детали бронирования</Title>
            <OrderReservationInfo />
            
            <ButtonsContainer>
                <ButtonContained isFullWidth={true}>Гости пришли</ButtonContained>
                <Flex $justify="space-between">
                    <ButtonOutlined color="danger">Отменить бронь</ButtonOutlined>
                    <ButtonOutlined color="main">В лист ожидания</ButtonOutlined>
                </Flex>
            </ButtonsContainer>
            
        </Panel>
    );
}