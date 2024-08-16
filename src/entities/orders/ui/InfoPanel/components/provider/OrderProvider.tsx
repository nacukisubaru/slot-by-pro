import { useState, ReactNode, FC } from 'react';
import { OrderInfoContext } from './context';

interface OrderInfoProviderProps {
    children: ReactNode
}

export const OrderInfoProvider: FC<OrderInfoProviderProps> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedId, setSelectedId] = useState<number>(0);

    const toggleOpen = () => {
        setIsOpen(prev => !prev);
    };

    const open = () => {
        setIsOpen(true);
    }

    const close = () => {
        setIsOpen(false);
    }

    return (
        <OrderInfoContext.Provider value={{ isOpen, toggleOpen, selectedId, setSelectedId, close, open }}>
            {children}
        </OrderInfoContext.Provider>
    );
};