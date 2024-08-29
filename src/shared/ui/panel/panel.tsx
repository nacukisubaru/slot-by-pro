import { FC, ReactNode } from 'react';
import { PanelStyles } from './styles';

interface PanelProps {
	isOpen?: boolean;
	children: ReactNode;
	height?: string;
	mediaHeight?: boolean;
}

export const Panel: FC<PanelProps> = ({
	isOpen = true,
	children,
	height,
	mediaHeight = false,
}) => {
	return (
		<PanelStyles
			$isOpen={isOpen}
			$height={height}
			$mediaHeight={mediaHeight}
		>
			{children}
		</PanelStyles>
	);
};
