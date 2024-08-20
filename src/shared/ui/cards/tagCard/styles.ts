import styled from 'styled-components';
import { TagContainerProps } from './types';
import { TVariant } from '../basicCard/types';
import { MAIN_COLOR, SECONDARY_BG_COLOR, TEXT_COLOR } from 'shared/consts';

const getVariantStyles = (variant: TVariant | undefined) => {
	switch (variant) {
		case 'main':
			return {
				background: MAIN_COLOR,
				color: 'white',
			};
		case 'secondary':
			return {
				background: SECONDARY_BG_COLOR,
				color: 'black',
			};
		case 'default':
			return {
				background: 'white',
				color: TEXT_COLOR,
			};
		default:
			return {
				background: 'white',
				color: TEXT_COLOR,
			};
	}
};

export const TagContainer = styled.div<TagContainerProps>`
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 5px 12px;
	gap: 8px;

	background: ${props => getVariantStyles(props.$variant).background};
	color: ${props => getVariantStyles(props.$variant).color};

	border-radius: 24px;
`;
