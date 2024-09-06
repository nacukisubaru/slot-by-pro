import styled, { css } from 'styled-components';
import { TypographyTextProps } from './types';
import {
	FULL_SLOT,
	MAIN_TEXT_COLOR,
	SUCCESS_COLOR,
	TEXT_COLOR,
} from 'shared/consts';
import { HOST } from 'shared/consts/https';
import { NEUTRAL_COLOR } from 'shared/consts/styleValues';

export const TypographyText = styled.p<TypographyTextProps>`
	font-family: Open Sans;
	font-size: ${props => {
		switch (props.$mode) {
			case 'small':
				return '14px';
			case 'medium':
				return '16px';
			case 'large':
				return '18px';
			case 'h3':
				return '20px';
			case 'h2':
				return '22px';
			case 'h1':
				return '34px';
			default:
				return '16px';
		}
	}};

	font-weight: ${props => (props.$isBold ? '600' : '400')};
	white-space: ${props => props.$whiteSpace || 'initial'};
	cursor: ${props => (props.$pointer ? 'pointer' : 'initial')};
	color: ${props => {
		switch (props.$colorVariant) {
			case 'main':
				return MAIN_TEXT_COLOR;
			case 'danger':
				return FULL_SLOT;
			case 'neutral':
				return NEUTRAL_COLOR;
			case 'success':
				return SUCCESS_COLOR;
			case 'white':
				return 'white';
			case 'inherit':
				return 'inherit';
			case 'default':
				return TEXT_COLOR;
			default:
				return TEXT_COLOR;
		}
	}};

	margin: 0;

	${props =>
		props.$truncate &&
		css`
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		`}

	${props =>
		props.$icon &&
		css`
			&:before {
				content: url(${HOST + props.$icon});
				margin-right: 5px;
				vertical-align: middle;
			}
		`};

	user-select: none;
	-webkit-user-select: none;
	-moz-user-select: none;
`;

export const TypographyContainer = styled.div<{ $marginBottom?: string }>`
	margin-bottom: ${props => props.$marginBottom || '6px'};
	margin-left: 10px;
`;
