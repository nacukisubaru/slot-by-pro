import { OrderFilterCard } from "features/orders/orderFilterCard";
import { OrderFilterManager } from "features/orders/orderFilterManager";

export const OrderFilterPanel = () => {
    return (
        <>
            <OrderFilterCard></OrderFilterCard>
            <OrderFilterManager></OrderFilterManager>
        </>
    );
} 
