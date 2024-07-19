import { FC, ReactNode } from 'react';
import ReactDOM from 'react-dom';
// import './Modal.css';

interface ModalProps { 
    isOpen: boolean, 
    onClose: () => void,
    children: ReactNode
}

const Modal: FC<ModalProps> = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    const modalRoot = document.getElementById('modal-root');
    if (!modalRoot) {
        console.error('Modal root not found');
        return null;
    }

    return ReactDOM.createPortal(
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-button" onClick={onClose}>
                    ×
                </button>
                {children}
            </div>
        </div>,
        modalRoot
    );
};

export default Modal;