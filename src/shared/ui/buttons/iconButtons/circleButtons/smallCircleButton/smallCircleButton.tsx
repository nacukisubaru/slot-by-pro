import { FC, ReactNode } from 'react';
import { Button } from './styles';

interface SmallCircleButtonProps {
	onClick?: () => void;
	children?: ReactNode;
	color?: string;
}

export const SmallCircleButton: FC<SmallCircleButtonProps> = ({
	onClick,
	children,
	color,
}) => {
	return (
		<Button $color={color} onClick={onClick}>
			{children}
		</Button>
	);
};
