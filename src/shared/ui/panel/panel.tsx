import { FC, ReactNode } from 'react';
import { PanelStyles } from './styles';

interface PanelProps {
	isOpen?: boolean;
	children: ReactNode;
	height?: string;
	mediaHeight?: boolean;
	maxHeight?: string;
	includePadding?: boolean;
}

export const Panel: FC<PanelProps> = ({
	isOpen = true,
	children,
	height,
	mediaHeight = false,
	maxHeight = '',
	includePadding = true,
}) => {
	return (
		<PanelStyles
			$isOpen={isOpen}
			$height={height}
			$mediaHeight={mediaHeight}
			$maxHeight={maxHeight}
			$includePadding={includePadding}
		>
			{children}
		</PanelStyles>
	);
};
