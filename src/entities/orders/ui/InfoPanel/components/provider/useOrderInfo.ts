import { useContext } from "react";
import { OrderInfoContext } from "./context";

export const useOrderInfo = () => {
    const context = useContext(OrderInfoContext);
    if (!context) {
        throw new Error('useOrderInfo must be used within an OrderInfoProvider');
    }
    return context;
};