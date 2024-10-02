import { FC } from 'react';
import { Button } from './styles';
import { ButtonContainedProps } from './types';

export const ButtonContained: FC<ButtonContainedProps> = ({
	children,
	padding,
	onClick,
	isFullWidth = false,
	background = '',
	color,
	hover = true,
	disabled = false,
}) => {
	return (
		<Button
			role="button-contained"
			$isFullWidth={isFullWidth}
			$padding={padding}
			$background={background}
			$color={color}
			$hover={hover}
			$disabled={disabled}
			onClick={onClick}
			disabled={disabled}
		>
			{children}
		</Button>
	);
};
