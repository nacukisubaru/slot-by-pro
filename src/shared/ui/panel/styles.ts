import { SECONDARY_BG_COLOR } from 'shared/consts';
import styled, { css } from 'styled-components';

interface PanelStylesProps {
	$isOpen: boolean;
	$height?: string;
	$mediaHeight?: boolean;
	$maxHeight?: string;
	$includePadding?: boolean;
	$roundedBorders?: boolean;
	$background?: string;
}

export const PanelStyles = styled.div<PanelStylesProps>`
	background: ${props => props.$background || SECONDARY_BG_COLOR};
	z-index: 0;
	display: flex;
	flex-direction: column;
	max-height: ${props => props.$maxHeight || 'initial'};
	height: ${props => props.$height || '82vh'};

	${props =>
		props.$roundedBorders &&
		css`
			border-radius: 24px;
		`};

	${props =>
		!props.$isOpen &&
		css`
			display: none;
		`}

	${props =>
		props.$includePadding &&
		css`
			padding: 12px;
			padding-right: 0px;
			padding-top: 16px;
		`}

	${props =>
		props.$mediaHeight &&
		css`
			@media screen and (max-height: 700px) {
				max-height: 100vh;
				height: 76vh;
			}

			@media screen and (max-height: 600px) {
				max-height: 100vh;
				height: 70vh;
			}
		`}
`;
