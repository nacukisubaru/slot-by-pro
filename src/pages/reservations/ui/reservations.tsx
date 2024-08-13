
import { DashboardContainer } from "widgets/dashboardContainer";
import { OrdersBoard } from "widgets/ordersBoard";

export const Reservations = () => {
    return (
        <DashboardContainer>
            <OrdersBoard />
        </DashboardContainer>
    );
}