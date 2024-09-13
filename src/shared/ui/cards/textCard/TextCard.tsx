import { Typography } from 'shared/ui/typography';
import { BasicCard } from '../basicCard';
import { FC, ReactNode } from 'react';
import { TVariant } from '../basicCard/types';

interface CardProps {
	children: ReactNode;
	variant?: TVariant;
	fitContent?: boolean;
	padding?: string;
}

export const TextCard: FC<CardProps> = ({
	variant = 'default',
	fitContent = true,
	children,
	padding,
}) => {
	return (
		<BasicCard
			variant={variant}
			fitContent={fitContent}
			styles={{ padding: padding || '4px 8px' }}
		>
			<Typography>{children}</Typography>
		</BasicCard>
	);
};
