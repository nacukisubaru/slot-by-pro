import { OrderList } from "entities/orders/ui/ordersList/orderList";
import { DashboardContainer } from "widgets/dashboardContainer";
import { OrdersBoard } from "widgets/ordersBoard/ordersBoard";

export const Reservations = () => {
    return (
        <DashboardContainer>
           <OrdersBoard />
        </DashboardContainer>
    );
}