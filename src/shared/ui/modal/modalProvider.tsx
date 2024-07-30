import { FC, ReactNode, useState } from "react";
import { ModalContext } from "shared/lib/modal";

interface ModalProviderProps {
    children: ReactNode
}

export const ModalProvider: FC<ModalProviderProps> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);

    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);
    
    return (
        <ModalContext.Provider value={{ openModal, closeModal, isOpen }}>
            {children}
        </ModalContext.Provider>
    );
};