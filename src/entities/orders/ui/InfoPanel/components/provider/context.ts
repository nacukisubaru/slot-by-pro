import { createContext } from "react";

interface OrderInfoContextType {
    isOpen: boolean;
    toggleOpen: () => void;
    selectedId: number;
    setSelectedId: (id: number) => void;
}


export const OrderInfoContext = createContext<OrderInfoContextType | undefined>(undefined);