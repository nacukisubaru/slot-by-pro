import styled from 'styled-components';

interface CardContainerProps {
	$width?: string;
	$height?: string;
}

export const CardContainer = styled.div<CardContainerProps>`
	width: ${props => props.$width || '595px'};
	height: ${props => props.$height || '573px'};
`;

export const HeaderWrapper = styled.div`
	background: white;
	border-radius: 20px 20px 0 0;
	height: 40px;
	padding: 16px;
`;

export const ContentContainer = styled.div`
	margin-right: 80px;
	margin-left: 80px;
	padding: 16px;
`;
