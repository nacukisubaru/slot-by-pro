import styled from 'styled-components';

interface OverlayProps {
	$isOpen: boolean; 
	$background?: string;
	$zIndex?: number;
}

export const Overlay = styled.div<OverlayProps>`
	display: ${props => (!props.$isOpen ? 'none' : 'flex')};
	align-items: center;
	justify-content: center;
	position: absolute;
	height: 100%;
	width: 100%;
	background: ${props => props.$background || '#3b423bcc'};
	z-index: ${props => props.$zIndex || 999};
`;

export const CloseButton = styled.div`
	position: absolute;
	bottom: 95vh;
	right: 2vh;
`;

export const ModalContent = styled.div``;
