import {
	DISABLED_COLOR,
	MAIN_COLOR,
	MAIN_HOVER_COLOR,
} from 'shared/consts/styleValues';
import styled, { css } from 'styled-components';

interface Button {
	$isFullWidth?: boolean;
	$padding?: string;
	$background?: string | false;
	$color?: string | false;
	$hover?: boolean;
	$disabled?: boolean;
	$borderColor?: string;
}

export const Button = styled.button<Button>`
	background-color: ${props => props.$background || MAIN_COLOR};
	color: white;
	padding: ${props => props.$padding || '8px'};
	color: ${props => props.$color || 'white'};
	border-radius: 48px;
	border-color: ${props => props.$borderColor};

	${props =>
		props.$isFullWidth &&
		css`
			width: 100%;
		`}

	${props =>
		props.$hover &&
		!props.$disabled &&
		css`
			&:hover {
				background-color: ${MAIN_HOVER_COLOR};
			}
		`};

	${props =>
		props.$disabled &&
		css`
			background-color: ${DISABLED_COLOR};
		`};

	user-select: none;
	-webkit-user-select: none;
	-moz-user-select: none;
`;
