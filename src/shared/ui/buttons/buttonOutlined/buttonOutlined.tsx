import { FC, ReactNode } from 'react';
import { Button } from './styles';
import { TColorText } from 'shared/types';

interface ButtonOutlined {
	children: ReactNode;
	onClick?: () => void;
	isFullWidth?: boolean;
	color?: TColorText;
}

export const ButtonOutlined: FC<ButtonOutlined> = ({
	children,
	isFullWidth = false,
	color,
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
