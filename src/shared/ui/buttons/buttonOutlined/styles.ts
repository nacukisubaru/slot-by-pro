import { MAIN_COLOR } from 'shared/consts/styleValues';
import { TColorText } from 'shared/types';
import styled, { css } from 'styled-components';

interface Button {
	$isFullWidth?: boolean;
	$color?: TColorText;
	$hide?: boolean;
}

export const Button = styled.button<Button>`
	color: ${MAIN_COLOR};
	padding: 8px 0;
	border-radius: 48px;
	background-color: transparent;

	${props =>
		props.$isFullWidth &&
		css`
			width: 100%;
		`}

	border: 1px solid ${MAIN_COLOR};
	border-radius: 24px;
	padding: 8px;

	transition: background-color 0.3s ease, border-color 0.3s ease;

	&:hover {
		background-color: rgba(87, 124, 240, 0.1);
		border-color: ${MAIN_COLOR};
	}

	${props =>
		props.$hide &&
		css`
			display: none;
		`}
`;
