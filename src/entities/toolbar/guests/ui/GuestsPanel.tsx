import { Panel } from "./styles";
import { FC } from "react";
import { GuestsCard } from "./GuestCard";

interface GuestsPanelProps {

}

export const GuestsPanel:FC<GuestsPanelProps> = ({}) => {
    return (
        <Panel>
            <GuestsCard guestName={"Тест тестович"} guestVisit={{visitStart: '12:00', visitEnd: '12:30'}} guestQuantity={2} tableName={"101"} />
            <GuestsCard guestName={"Кек кекович"} guestVisit={{visitStart: '12:35', visitEnd: '12:45'}} guestQuantity={2} tableName={"102"} />
        </Panel>
    );
}