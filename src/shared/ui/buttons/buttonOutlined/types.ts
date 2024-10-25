import { ReactNode } from 'react';
import { TColorText } from 'shared/types';

export interface ButtonOutlinedProps {
	children: ReactNode;
	onClick?: () => void;
	isFullWidth?: boolean;
	color?: TColorText;
	hideButton?: boolean;
	disabled?: boolean;
}
