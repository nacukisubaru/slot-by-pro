import { FC, ReactNode, SyntheticEvent } from 'react';
import { Button } from './styles';
import { BasicCircleButtonVariant } from './types';

interface BasicCircleButtonProps {
	onClick?: (event: SyntheticEvent) => void;
	children: ReactNode;
	variant?: BasicCircleButtonVariant;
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
