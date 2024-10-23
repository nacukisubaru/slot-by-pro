import { FC } from 'react';
import { Typography } from 'shared/ui/typography';
import { BasicCard } from '../basicCard';
import { TagContainer } from './styles';
import { SmallCloseIconButton } from 'shared/ui/buttons/iconButtons/smallCloseButton';
import { TagCardProps } from './types';

export const TagCard: FC<TagCardProps> = ({
	name,
	border,
	outputCloseButton = true,
	outputCloseButtonVariant,
	onClick,
	typographyProps,
	variant,
	padding,
}) => {
	return (
		<BasicCard
			fitContent={true}
			styles={{ border, borderRadius: '50px' }}
			variant={variant}
			isRoundedCorners={true}
		>
			<TagContainer $variant={variant} style={{ padding }}>
				<Typography colorVariant={'inherit'} {...typographyProps}>
					{name}
				</Typography>
				{outputCloseButton && (
					<SmallCloseIconButton
						onClick={onClick}
						variant={outputCloseButtonVariant}
					/>
				)}
			</TagContainer>
		</BasicCard>
	);
};
