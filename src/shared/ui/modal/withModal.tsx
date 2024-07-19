import { useState } from "react";
import Modal from "./modal";
import { JSX } from "react/jsx-runtime";

export function withModal<P>(
    Component: React.ComponentType<P>,
) {
    
    return (props: JSX.IntrinsicAttributes & P) => {
        const [isOpen, setIsOpen] = useState(false);
        const openModal = () => setIsOpen(true);
        const closeModal = () => setIsOpen(false);
        
        return (
            <Modal isOpen={isOpen} onClose={closeModal}>
                <Component {...props} 
                    openModal={openModal}
                    closeModal={closeModal} 
                    isOpenModal={isOpen} 
                />
            </Modal>
        );
    }
}