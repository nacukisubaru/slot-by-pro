import { FC } from 'react';
import { Card } from './styles';
import { BasicCardProps } from './types';

export const BasicCard: FC<BasicCardProps> = ({
	children,
	variant,
	fitContent = false,
	isRoundedCorners = true,
	styles,
	show = true,
	onClick,
}) => {
	return (
		<Card
			$variant={variant}
			$fitContent={fitContent}
			$isRoundedCorners={isRoundedCorners}
			$border={styles?.border}
			$borderRadius={styles?.borderRadius}
			$borderTopLeftRadius={styles?.borderTopLeftRadius}
			$borderTopRightRadius={styles?.borderTopRightRadius}
			$padding={styles?.padding}
			$show={show}
			onClick={onClick}
		>
			{children}
		</Card>
	);
};
