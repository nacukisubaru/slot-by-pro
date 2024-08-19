import { OrderDetail } from "features/orders/orderDetail";
import { Container } from "./styles";
import { Guests } from "features/hallmapToolbar/guests";
import { HallmapManager } from "features/hallmapManager";

export const HallmapEventDashboard = () => {
    return (
        <Container>
            <HallmapManager />
            <OrderDetail />
            <Guests />
        </Container>
    );
}