import styled from "styled-components";

export const Overlay = styled.div<{$isOpen: boolean}>`
    display: ${props => !props.$isOpen ? 'none' : 'flex' };
    align-items: center;
    justify-content: center;
    position: absolute;
    height: 100%;
    width: 100%;
    background: #3B423BCC;
    z-index: 999;
`;

export const CloseButton = styled.div`
    position: absolute;
    bottom: 95vh;
    right: 2vh;
`;

export const ModalContent = styled.div`
`;
