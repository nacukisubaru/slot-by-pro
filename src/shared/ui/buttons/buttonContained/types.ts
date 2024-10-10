import { ReactNode } from 'react';
import { TColorText } from 'shared/types';

export interface ButtonContainedProps {
	children: ReactNode;
	onClick?: () => void;
	isFullWidth?: boolean;
	color?: TColorText;
	padding?: string;
	background?: string | false;
	hover?: boolean;
	borderColor?: string;
	disabled?: boolean;
}
