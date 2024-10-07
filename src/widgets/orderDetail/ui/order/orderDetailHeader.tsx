import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';

import { TopButtonsContainer } from '../styles';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC } from 'react';
import { OrderDetailHeaderProps } from '../types';
import { stateMap } from 'entities/orders';
import { BasicCircleButton } from 'shared/ui/buttons/iconButtons/circleButtons';
import { useOrderDetailHeaderSettings } from 'widgets/orderDetail/lib/hooks/useOrderDetailHeaderSettings';

export const OrderDetailHeader: FC<OrderDetailHeaderProps> = ({
	includeCloseButton = false,
	includePenButton = false,
	roundedBorders = false,
	open,
	close,
	orderState,
}) => {
	const {
		color,
		variant,
		restTimeVariant,
		iconSrc,
		isLightIcon,
		hasEditButton,
		hasRestTime,
	} = useOrderDetailHeaderSettings(orderState, includePenButton);

	return (
		<TopButtonsContainer
			$colorVariant={variant}
			$roundedBorders={roundedBorders}
		>
			<Flex $gap="4px" $alignItems="center">
				<Typography
					colorVariant={color}
					icon={{
						src: iconSrc,
						size: 'medium',
					}}
				>
					{stateMap.get(orderState)}
				</Typography>
				{hasRestTime && (
					<BasicCircleButton variant={restTimeVariant}>
						{/* TODO add current time */}
						{'2:19'}
					</BasicCircleButton>
				)}
			</Flex>
			<Flex>
				{hasEditButton && (
					<PenIconButton onClick={open} light={isLightIcon} />
				)}
				{includeCloseButton && (
					<CloseIconButton onClick={close} light={isLightIcon} />
				)}
			</Flex>
		</TopButtonsContainer>
	);
};
