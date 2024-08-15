import { OrderInfoProvider } from "entities/orders";
import { Guests } from "features/hallmapToolbar/guests";
import { OrderDetail } from "features/orders/orderDetail";

export const GuestsTool = () => {
    return (
        <OrderInfoProvider>
            <OrderDetail />
            <Guests />
        </OrderInfoProvider>
    );
}