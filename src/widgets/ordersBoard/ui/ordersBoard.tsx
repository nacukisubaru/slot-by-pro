import { OrdersTableList } from "features/orders/ordersTableList";
import { Container, MarginLeft } from "./styles";
import { OrderDetail } from "features/orders/orderDetail";

export const OrdersBoard = () => {
    return (
        <Container>
            <MarginLeft>
                <OrdersTableList />
            </MarginLeft>
            <OrderDetail />
        </Container>
    );
}