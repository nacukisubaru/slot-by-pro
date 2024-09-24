import { FC, ReactNode } from 'react';
import { Button } from './styles';
import { TColorText } from 'shared/types';

interface ButtonTextProps {
	children: ReactNode;
	onClick?: () => void;
	isFullWidth?: boolean;
	color?: TColorText;
}

export const ButtonText: FC<ButtonTextProps> = ({
	children,
	isFullWidth = false,
	color = 'default',
	onClick,
}) => {
	return (
		<Button
			role="button-outlined"
			$isFullWidth={isFullWidth}
			$color={color}
			onClick={onClick}
		>
			{children}
		</Button>
	);
};
