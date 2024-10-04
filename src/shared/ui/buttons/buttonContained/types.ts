import { ReactNode } from 'react';

export interface ButtonContainedProps {
	children: ReactNode;
	onClick?: () => void;
	isFullWidth?: boolean;
	padding?: string;
	background?: string | false;
	color?: string | false;
	hover?: boolean;
	borderColor?: string;
	disabled?: boolean;
}
