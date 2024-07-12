import { BasicCard } from "shared/ui/cards/basicCard";
import { Panel } from "./styles/panel";
import { Typography } from "shared/ui/typography";

export const OrderInfoPanel = () => {
    return (
        <Panel>
            <Typography mode="large" isBold={true}>Информация о бронировании</Typography>
            <Typography mode="large" isMainColor={true}>Контактная информация</Typography>
            <BasicCard>
                <Typography mode="small">Имя</Typography>
                <Typography isBold={true}>Анатолий</Typography>

                <Typography mode="small">Номер телефона</Typography>
                <Typography isBold={true}>+7 999 999 99 99</Typography>

                <Typography mode="small">Комментарий из карточки гостя</Typography>

                
            </BasicCard>

            <Typography mode="large" isMainColor={true}>Детали бронирования</Typography>
        </Panel>
    );
}