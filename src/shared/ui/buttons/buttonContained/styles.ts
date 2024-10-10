import {
	DISABLED_COLOR,
	FULL_SLOT,
	MAIN_COLOR,
	MAIN_HOVER_COLOR,
	TEXT_COLOR,
} from 'shared/consts/styleValues';
import { TColorText } from 'shared/types';
import styled, { css } from 'styled-components';

interface Button {
	$isFullWidth?: boolean;
	$padding?: string;
	$background?: string | false;
	$color?: TColorText;
	$hover?: boolean;
	$disabled?: boolean;
	$borderColor?: string;
}

const getColor = (type: TColorText = 'default') => {
	switch (type) {
		case 'main':
			return MAIN_COLOR;
		case 'danger':
			return FULL_SLOT;
		case 'basic':
			return TEXT_COLOR;
		default:
			return 'white';
	}
};

export const Button = styled.button<Button>`
	background-color: ${props => props.$background || MAIN_COLOR};
	padding: ${props => props.$padding || '8px'};
	color: ${props => getColor(props.$color)};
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
