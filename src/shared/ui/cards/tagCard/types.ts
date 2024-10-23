import { ITypography } from 'shared/ui/typography';

type TVariant = 'main' | 'secondary' | 'default';

export interface TagCardProps {
	name: string;
	border?: string;
	onClick?: () => void;
	outputCloseButton?: boolean;
	typographyProps?: ITypography;
	outputCloseButtonVariant?: 'default' | 'white';
	variant?: TVariant;
	padding?: string;
}

export interface TagContainerProps {
	$variant?: TVariant;
}
