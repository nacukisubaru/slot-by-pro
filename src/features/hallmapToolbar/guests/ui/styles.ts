import { DANGER_COLOR, MAIN_COLOR } from 'shared/consts';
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
	z-index: 1;
	padding: 8px;
	border-radius: 24px;
	background: #fff;
	margin: 0 auto;
	width: fit-content;
	margin-bottom: 8px;
`;

export const GuestsTitle = styled.div<{ variant: 'main' | 'danger', fontSize?: number }>`
	width: 94%;
	margin: 0 auto;
	height: 24px;
	min-height: 24px;
	border-radius: 20px;
	display: flex;
	align-items: center;
	justify-content: center;
	color: #fff;
	font-weight: bold;
	margin-bottom: 8px;
	margin-top: 8px;
	font-size: ${props => `${props.fontSize}px` || '16px'};
	position: sticky;
	top: 0px;
	z-index: 1;
	background: ${props => props.variant === 'main' ? MAIN_COLOR : DANGER_COLOR};
`;

export const GuestsTime = styled.div<{ variant: 'main' | 'danger' }>`
	width: fit-content;
	margin: 0 auto;
	padding: 4px 16px;
	height: 16px;
	min-height: 16px;
	border-radius: 20px;
	display: flex;
	align-items: center;
	justify-content: center;
	color: #fff;
	font-weight: bold;
	font-size: 12px;
	margin-bottom: -12px;
	z-index: 1;
	position: sticky;
	top: 28px;
	background: ${props => props.variant === 'main' ? MAIN_COLOR : DANGER_COLOR};
`;

export const GuestsList = styled.div<{ref?: any}>`
	overflow-y: auto;
	overflow-x: hidden;
	padding-bottom: 32px;
`;

export const RightIcon = styled.div`
	position: absolute;
	right: 0px;
`;