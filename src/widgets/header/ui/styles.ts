import styled from 'styled-components';

export const Wrapper = styled.div`
	display: flex;
	align-items: center;
	gap: 34px;
	margin-top: -4px;
	margin: 0 25px;

	@media only screen and (min-device-width: 768px) and (max-device-width: 820px) and (orientation: portrait) {
		gap: 15px;
	}

	@media only screen and (min-device-width: 1024px) and (max-device-width: 1024px) and (orientation: landscape) {
		gap: 15px;
	}
`;

export const Column = styled.div``;

export const ProfileContainer = styled.div`
	position: relative;
`;

export const ProfilePopover = styled.div`
	position: absolute;
	top: 50px;
	right: 0px;
	background: #fff;
	width: 180px;
	z-index: 2;
	padding: 8px;
	border-radius: 10px;
	display: flex;
	flex-direction: column;
	align-items: stretch;
`;