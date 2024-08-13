import { OrdersTableList } from "features/orders/ordersTableList";
import { Container } from "./styles";

export const OrdersBoard = () => {
    return (
        <Container>
            <OrdersTableList />
        </Container>
    );
}