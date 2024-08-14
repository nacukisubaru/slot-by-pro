import { OrdersTableList } from "features/orders/ordersTableList";
import { Container } from "./styles";
import { OrderInfoPanel } from "entities/orders";

export const OrdersBoard = () => {
    return (
        <Container>
            <OrdersTableList />
            <OrderInfoPanel />
        </Container>
    );
}