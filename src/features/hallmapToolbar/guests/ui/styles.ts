import styled from 'styled-components';

export const TabContainer = styled.div`
	position: relative;
`;

export const TabCounter = styled.div<{ $left?: string }>`
	position: absolute;
	top: 0px;
	left: ${props => props.$left || '105px'};
`;

export const MarginBottom = styled.div`
	top: 0;
	background-color: white;
	z-index: 1;
	padding: 8px;
	border-bottom: 1px solid #ccc;
	border-radius: 24px;
	width: fit-content;
	margin: 0 auto;
	margin-bottom: 16px;
`;
