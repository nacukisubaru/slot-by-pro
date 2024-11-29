import React from 'react';
import { ReactNode } from 'react';

export interface ITypography {
	isBold?: boolean;
	colorVariant?: TColorVariant;
	truncate?: boolean;
	icon?: Icon;
	pointer?: boolean;
	whiteSpace?: string;
	wordBreak?: string;
	mode?: TMode;
	textAlignCenter?: boolean;
}

interface Icon {
	src?: string;
	size?: 'small' | 'medium' | 'large';
	align?: string;
}

export interface TypographyProps
	extends ITypography,
		React.HTMLAttributes<HTMLDivElement> {
	children: ReactNode;
}

export interface TypographyTextProps {
	$mode?: TMode;
	$isBold?: boolean;
	$colorVariant?: TColorVariant;
	$truncate?: boolean;
	$whiteSpace?: string;
	$wordBreak?: string;
	$pointer?: boolean;
	$icon?: string;
	$textAlignCenter?: boolean;
}

export type TMode = 'smaller' | 'small' | 'medium' | 'large' | 'h3' | 'h2' | 'h1';
export type TColorVariant =
	| 'white'
	| 'main'
	| 'danger'
	| 'default'
	| 'inherit'
	| 'neutral'
	| 'success';
