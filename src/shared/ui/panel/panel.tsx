import { FC, ReactNode } from 'react';
import { PanelStyles } from './styles';

interface PanelProps {
	isOpen?: boolean;
	children: ReactNode;
	height?: string;
	mediaHeight?: boolean;
	maxHeight?: string;
}

export const Panel: FC<PanelProps> = ({
	isOpen = true,
	children,
	height,
	mediaHeight = false,
	maxHeight = '',
}) => {
	return (
		<PanelStyles
			$isOpen={isOpen}
			$height={height}
			$mediaHeight={mediaHeight}
			$maxHeight={maxHeight}
		>
			{children}
		</PanelStyles>
	);
};
