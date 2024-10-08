import { DANGER_COLOR, DEFAULT_BG_COLOR, WARNING_COLOR } from 'shared/consts';
import styled from 'styled-components';
import { BasicCircleButtonVariant } from './types';
import {
	DARK_TEXT_COLOR,
	INFO_COLOR,
	MAIN_COLOR,
	MAIN_TEXT_COLOR,
} from 'shared/consts/styleValues';

interface ButtonProps {
	$variant?: BasicCircleButtonVariant;
}

const getVariantStyles = (variant: BasicCircleButtonVariant | undefined) => {
	switch (variant) {
		case 'danger':
			return {
				background: DANGER_COLOR,
				color: DARK_TEXT_COLOR,
			};
		case 'warning':
			return {
				background: WARNING_COLOR,
				color: DARK_TEXT_COLOR,
			};
		case 'info':
			return {
				background: INFO_COLOR,
				color: DARK_TEXT_COLOR,
			};
		case 'light-danger':
			return {
				background: DEFAULT_BG_COLOR,
				color: DANGER_COLOR,
			};
		case 'light-warning':
			return {
				background: DEFAULT_BG_COLOR,
				color: WARNING_COLOR,
			};
		default:
			return {
				background: DEFAULT_BG_COLOR,
				color: MAIN_TEXT_COLOR,
			};
	}
};

export const Button = styled.div<ButtonProps>`
	height: fit-content;
	padding: 1px 4px;
	min-width: 34px;
	box-sizing: border-box;
	border-radius: 24px;
	background: ${props => getVariantStyles(props.$variant).background};
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 14px;
	line-height: 16px;
	color: ${props => getVariantStyles(props.$variant).color};
	border-width: 1px;
	border-style: solid;
	border-color: ${props =>
		props.$variant === 'default' ? MAIN_COLOR : 'transparent'};
	font-weight: 600;
	cursor: ${props => (props.onClick ? 'pointer' : 'default')};
`;
