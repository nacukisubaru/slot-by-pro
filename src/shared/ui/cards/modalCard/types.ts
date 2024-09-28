import { ReactNode } from 'react';
import { TVariant } from '../basicCard';
import { TMode } from 'shared/ui/typography';

export interface CardProps {
	children: ReactNode;
	headerContent?: ReactNode;
	styles?: {
		height?: string;
		width?: string;
		fontSize?: TMode;
		isBold?: boolean;
		cardVariant?: TVariant;
		padding?: string;
		header?: {
			height?: string;
			padding?: string;
		};
	};
	indentsCard?: boolean;
	buttons?: ReactNode[];
	onClose?: () => void;
	canClose?: boolean;
}

export interface ContentContainerProps {
	$margins?: boolean;
	$padding?: string;
}

export interface HeaderWrapperProps {
	$height?: string;
	$padding?: string;
}
