import { createContext, useContext, useState, ReactNode } from 'react';

// Определение типов для контекста
interface OrderInfoContextType {
    isOpen: boolean;
    toggleOpen: () => void;
    selectedId: number | null;
    setSelectedId: (id: number) => void;
}

// Создание контекста
const OrderInfoContext = createContext<OrderInfoContextType | undefined>(undefined);

// Провайдер контекста
const OrderInfoProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const toggleOpen = () => {
        setIsOpen(prev => !prev);
    };

    return (
        <OrderInfoContext.Provider value={{ isOpen, toggleOpen, selectedId, setSelectedId }}>
            {children}
        </OrderInfoContext.Provider>
    );
};

// Хук для использования контекста
const useOrderInfo = () => {
    const context = useContext(OrderInfoContext);
    if (!context) {
        throw new Error('useOrderInfo must be used within an OrderInfoProvider');
    }
    return context;
};

export { OrderInfoProvider, useOrderInfo };