import { ReactNode } from 'react';

export type TVariant =
	| 'main'
	| 'secondary'
	| 'disabled'
	| 'default'
	| 'info'
	| 'transparent';

export interface CardProps {
	$variant?: TVariant;
	$fitContent?: boolean;
	$isRoundedCorners?: boolean;
	$border?: string;
	$borderRadius?: string;
	$borderTopLeftRadius?: string;
	$borderTopRightRadius?: string;
	$padding?: string;
	$show?: boolean;
}

export interface BasicCardProps {
	children: ReactNode;
	variant?: TVariant;
	fitContent?: boolean;
	isRoundedCorners?: boolean;
	show?: boolean;
	styles?: {
		padding?: string;
		border?: string;
		borderRadius?: string;
		borderTopLeftRadius?: string;
		borderTopRightRadius?: string;
	};
	onClick?: () => void;
}
