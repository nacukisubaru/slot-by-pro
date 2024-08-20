import {
	DISABLED_INPUT_COLOR,
	MAIN_COLOR,
	SHADOW_COLOR,
	TEXT_COLOR,
} from 'shared/consts';
import { styled, css } from 'styled-components';

export interface InputProps {
	$height?: string;
	$width?: string;
	$padding?: string;
	$fontSize?: string;
	$cursorPointer?: boolean;
	$borderRadius?: string;
}

export const sharedStyles = css<InputProps>`
	border-width: 1px;
	border-radius: ${props => props.$borderRadius || '24px'};
	border: 1px solid white;
	font-size: ${props => props.$fontSize || '14px'};
	height: ${props => props.$height || '40px'};
	width: ${props => props.$width || 'initial'};
	padding: ${props => props.$padding || 'initial'};
	background: white;
	color: ${TEXT_COLOR};

	font-size: 16px;
	font-family: Open Sans;

	width: 96%;
	outline: none;

	${props =>
		props.$cursorPointer &&
		css`
			cursor: pointer;
		`}

	&:focus {
		border-color: ${MAIN_COLOR};
		box-shadow: 0 0 5px ${SHADOW_COLOR};
	}
`;

export const InputText = styled.input<InputProps>`
	${sharedStyles}
	height: ${props => props.$height || '40px'};
	width: ${props => props.$width || 'initial'};
	padding: ${props => props.$padding || 'initial'};

	&:disabled {
		background-color: ${DISABLED_INPUT_COLOR};
		color: white;
		border-color: ${DISABLED_INPUT_COLOR};
	}
`;
