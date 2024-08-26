import styled, { css } from 'styled-components';
import { CardProps } from './types';
import {
	DEFAULT_BG_COLOR,
	DISABLED_COLOR,
	INFO_COLOR,
	MAIN_BG_COLOR,
	SECONDARY_BG_COLOR,
} from 'shared/consts';

export const Card = styled.div<CardProps>`
	${props =>
		!props.$show &&
		css`
			display: none;
		`}

	${props =>
		props.$isRoundedCorners &&
		css`
			border-radius: 24px;
		`}

	
	border: 1px solid ${props => props.$border || DEFAULT_BG_COLOR};
	box-sizing: border-box;

    ${props =>
		props.$border &&
		css`
			border-radius: 24px;
		`}
    
    width: ${props => (props.$fitContent ? 'fit-content' : 'initial')};
	background: ${props => {
		switch (props.$variant) {
			case 'main':
				return SECONDARY_BG_COLOR;
			case 'secondary':
				return MAIN_BG_COLOR;
			case 'disabled':
				return DISABLED_COLOR;
			case 'info':
				return INFO_COLOR;
			case 'default':
				return '#FFFFFF';
			default:
				return '#FFFFFF';
		}
	}};
`;
