import { FC, ReactNode } from 'react';
import { Button } from './styles';
import { TVariant } from './types';

interface BasicCircleButtonProps {
	onClick?: () => void;
	children: ReactNode;
	variant?: TVariant;
}

export const BasicCircleButton: FC<BasicCircleButtonProps> = ({
	onClick,
	children,
	variant,
}) => {
	return (
		<Button onClick={onClick} $variant={variant || 'default'}>
			{children}
		</Button>
	);
};
