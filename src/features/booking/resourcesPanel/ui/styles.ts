import { SECONDARY_BG_COLOR } from 'shared/consts';
import styled from 'styled-components';

export const Container = styled.div<{ $showBigResources: boolean }>`
	overflow-y: auto;
	height: ${props => (props.$showBigResources ? '90px' : '142px')};
	background: ${SECONDARY_BG_COLOR};
	transition-duration: 0.2s;
`;
