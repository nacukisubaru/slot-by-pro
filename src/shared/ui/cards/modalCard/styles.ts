import styled, { css } from 'styled-components';

interface CardContainerProps {
	$width?: string;
	$height?: string;
}

export const CardContainer = styled.div<CardContainerProps>`
	width: ${props => props.$width || '595px'};
	height: ${props => props.$height || 'initial'};

	@media only screen and (min-device-width: 768px) and (max-device-width: 1024px) and (-webkit-min-device-pixel-ratio: 2) and (orientation: portrait) {
		width: 725px;
	}
`;

export const HeaderWrapper = styled.div`
	background: white;
	border-radius: 20px 20px 0 0;
	height: 40px;
	padding: 16px;
`;

interface ContentContainerProps {
	$margins?: boolean;
}

export const ContentContainer = styled.div<ContentContainerProps>`
	${props =>
		props.$margins &&
		css`
			margin-right: 80px;
			margin-left: 80px;
		`};

	padding: 16px;
`;
