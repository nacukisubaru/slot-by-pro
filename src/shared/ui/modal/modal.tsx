import { FC, ReactNode } from 'react';
import ReactDOM from 'react-dom';
import { CloseButton, ModalContent, Overlay } from './styles';
import { IconButton } from '../buttons/iconButtons/iconButton';
import closeIcon from 'assets/icons/close-icon-white.svg';
import { useModal } from 'shared/lib/modal';

interface ModalProps {
    children: ReactNode
    showCloseButton?: boolean
}

export const Modal: FC<ModalProps> = ({ children, showCloseButton = false }) => {
    const { isOpen, closeModal } = useModal();

    const modalRoot = document.getElementById('modal-root');
    if (!modalRoot) {
        console.error('Modal root not found');
        return null;
    }

    return ReactDOM.createPortal(
        <Overlay $isOpen={isOpen}>
            {showCloseButton && (
                <CloseButton>
                    <IconButton
                        role="close-button"
                        iconSrc={closeIcon}
                        styles={{ iconHeight: '16px' }}
                        onClick={closeModal}
                    />
                </CloseButton>
            )}
            {isOpen ? (
                <ModalContent>
                    {children}
                </ModalContent>
            ) : <></>}
        </Overlay>
        ,
        modalRoot
    );
};