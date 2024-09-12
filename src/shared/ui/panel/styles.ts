import { SECONDARY_BG_COLOR } from 'shared/consts';
import styled, { css } from 'styled-components';

interface PanelStylesProps {
	$isOpen: boolean;
	$height?: string;
	$mediaHeight?: boolean;
	$maxHeight?: string;
	$includePadding?: boolean;
}

export const PanelStyles = styled.div<PanelStylesProps>`
	background: ${SECONDARY_BG_COLOR};
	z-index: 0;
	display: flex;
	flex-direction: column;
	max-height: ${props => props.$maxHeight || 'initial'};

	${props =>
		props.$height &&
		css`
			height: ${props.$height};
		`}

	${props =>
		!props.$isOpen &&
		css`
			display: none;
		`}

	${props => props.$includePadding && css`
		padding: 12px;
		padding-top: 16px;
	`}

	height: 82vh;

	/* @media only screen and (max-width: 1280px) {
		height: 82vh;
	} */
	
	@media screen and (max-height: 700px) {
		max-height: 100vh;
		height: 76vh;
	}

	@media screen and (max-height: 600px) {
		max-height: 100vh;
		height: 70vh;
	}
`;
