import { FC } from 'react';
import { TooltipProps } from './types';
import { TooltipContainer, TooltipLabel } from './styles';

export const Tooltip: FC<TooltipProps> = ({ children, label }) => {
	return (
		<TooltipContainer>
			{children}
			<TooltipLabel>{label}</TooltipLabel>
		</TooltipContainer>
	);
};
