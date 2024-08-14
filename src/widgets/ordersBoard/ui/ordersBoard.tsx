import { OrdersTableList } from "features/orders/ordersTableList";
import { Container, MarginLeft } from "./styles";
import { OrderInfoPanel } from "entities/orders";

export const OrdersBoard = () => {
    return (
        <Container>
            <MarginLeft>
                <OrdersTableList />
            </MarginLeft>
            <OrderInfoPanel />
        </Container>
    );
}