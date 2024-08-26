import styled from 'styled-components';
import calendarIcon from 'assets/icons/calendar-icon.svg';
import { HOST } from 'shared/consts/https';

export const InputWrapper = styled.div`
	position: relative;
    width: 380px;

	&:after {
		content: '';
		background: url(${HOST + calendarIcon}) no-repeat 50% 100%;
		position: absolute;
		height: 50px;
		width: 50px;
		bottom: 7px;
		left: -11px;
		cursor: pointer;
	}
`;

export const MaginLeft = styled.div`
	margin-left: 30px;
`;

export const Container = styled.div`
	position: relative;
`;
