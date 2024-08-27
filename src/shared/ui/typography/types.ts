import { ReactNode } from 'react';

export interface ITypography {
	isBold?: boolean;
	colorVariant?: TColorVariant;
	truncate?: boolean;
}

export interface TypographyProps extends ITypography {
	mode?: TMode;
	isBold?: boolean;
	colorVariant?: TColorVariant;
	children: ReactNode;
	truncate?: boolean;
	whiteSpace?: string;
}

export interface TypographyTextProps {
	$mode?: TMode;
	$isBold?: boolean;
	$colorVariant?: TColorVariant;
	$truncate?: boolean;
	$whiteSpace?: string;
}

export type TMode = 'small' | 'medium' | 'large' | 'h3' | 'h2' | 'h1';
export type TColorVariant = 'white' | 'main' | 'danger' | 'default' | 'inherit';
