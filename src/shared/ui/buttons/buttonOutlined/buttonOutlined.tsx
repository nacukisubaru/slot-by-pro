import { FC, ReactNode } from 'react';
import { Button } from './styles';
import { TColorText } from 'shared/types';

interface ButtonOutlined {
	children: ReactNode;
	onClick?: () => void;
	isFullWidth?: boolean;
	color?: TColorText;
	hideButton?: boolean;
}

export const ButtonOutlined: FC<ButtonOutlined> = ({
	children,
	isFullWidth = false,
	color,
	onClick,
	hideButton = false,
}) => {
	return (
		<Button
			role="button-outlined"
			$isFullWidth={isFullWidth}
			$color={color}
			$hide={hideButton}
			onClick={onClick}
		>
			{children}
		</Button>
	);
};
