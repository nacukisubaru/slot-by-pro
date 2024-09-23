import { MAIN_TEXT_COLOR, TEXT_COLOR } from 'shared/consts/styleValues';
import { TabElementProps, TabsWrapperProps } from 'shared/types/tabsTypes';
import styled, { css } from 'styled-components';

export const TabElement = styled.div<TabElementProps>`
	padding: 10px;
	cursor: pointer;
	color: ${TEXT_COLOR};
	border-radius: 4px;
	font-weight: 600;
	font-size: 18px;

	user-select: none;
	-webkit-user-select: none;
	-moz-user-select: none;

	${props =>
		props.$isHighlighted &&
		css`
			color: ${MAIN_TEXT_COLOR};
			text-decoration: underline;
			text-underline-offset: 7px;
			text-decoration-thickness: 2px;
		`}
`;

export const TabsWrapper = styled.div<TabsWrapperProps>`
	display: flex;
	gap: 10px;
	margin-bottom: 16px;
	
	@media only screen and (min-device-width: 768px) and (max-device-width: 768px) {
		overflow-x: auto;
	}

	@media only screen and (min-device-width: 820px) and (max-device-width: 820px) {
		overflow-x: auto;
	}
`;

export const TabsPanelContainer = styled.div`
	user-select: none;
	-webkit-user-select: none;
	-moz-user-select: none;
`;
