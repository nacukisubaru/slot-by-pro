import { createContext, FC, ReactNode, useContext, useState } from "react";

interface ModalProviderProps {
    children: ReactNode
}

interface ModalContextType {
    isOpen: boolean,
    openModal: () => void
    closeModal: () => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

const ModalProvider: FC<ModalProviderProps> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);

    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);
    
    return (
        <ModalContext.Provider value={{ openModal, closeModal, isOpen }}>
            {children}
        </ModalContext.Provider>
    );
};

const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('useModal must be used within an ModalProvider');
    }
    return context;
};

export {useModal, ModalProvider}