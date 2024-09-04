import { FC } from 'react';
import { TypographyProps } from './types';
import { TypographyText } from './styles';

export const Typography: FC<TypographyProps> = ({
	children,
	mode,
	isBold = false,
	truncate = false,
	colorVariant = 'default',
	whiteSpace = '',
	pointer = false,
	icon = '',
	...rest
}) => {
	return (
		<TypographyText
			$mode={mode}
			$isBold={isBold}
			$colorVariant={colorVariant}
			$truncate={truncate}
			$whiteSpace={whiteSpace}
			$pointer={pointer}
			$icon={icon}
			{...rest}
		>
			{children}
		</TypographyText>
	);
};
