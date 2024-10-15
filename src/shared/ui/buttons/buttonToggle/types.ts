import { ReactNode } from 'react';

export interface ButtonToggleProps {
	children: ReactNode;
	onClick?: () => void;
	isChecked?: boolean;
}
