import { MAIN_COLOR } from 'shared/consts';
import styled from 'styled-components';

export const MarginBottom = styled.div`
	margin-bottom: 16px;

	position: sticky;
	top: -1px;
	background-color: white;
	z-index: 1;
	border-radius: 12px;
	&.is-pinned {
		border-top-left-radius: 0px;
		border-top-right-radius: 0px;
		box-shadow: 0px 10px 20px ${MAIN_COLOR};
		transition-duration: 0.7s;
	}
`;

export const CardContent = styled.div`
	padding: 4px 8px;
`;
