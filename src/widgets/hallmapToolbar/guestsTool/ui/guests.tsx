import { OrderInfoPanel, OrderInfoProvider } from "entities/orders";
import { Guests } from "features/hallmapToolbar/guests";

export const GuestsTool = () => {
    return (
        <OrderInfoProvider>
            <OrderInfoPanel />
            <Guests />
        </OrderInfoProvider>
    );
}