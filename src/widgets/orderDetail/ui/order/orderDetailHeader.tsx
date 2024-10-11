import { CloseIconButton } from 'shared/ui/buttons/iconButtons/closeButton';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';

import { TopButtonsContainer } from '../styles';
import { Flex } from 'shared/ui/flex';
import { FC } from 'react';
import { OrderDetailHeaderProps } from '../types';
import { useOrderDetailHeader } from 'widgets/orderDetail/lib/hooks/useOrderDetailHeader';
import { OrderDetailHeaderTitle } from './orderDetailHeaderTitle';
import { OrderDetailHeaderTimer } from './orderDetailHeaderTimer';

export const OrderDetailHeader: FC<OrderDetailHeaderProps> = ({
	includeCloseButton = false,
	includePenButton = false,
	roundedBorders = false,
	open,
	close,
	order,
}) => {
	const { variant } = useOrderDetailHeader(order);

	const hasEditIcon = !order.appointment?.dt_visit_end && includePenButton;

	return (
		<TopButtonsContainer
			$colorVariant={variant}
			$roundedBorders={roundedBorders}
		>
			<Flex $gap="4px" $alignItems="center">
				<OrderDetailHeaderTitle order={order} variant={variant} />
				<OrderDetailHeaderTimer order={order} variant={variant} />
			</Flex>
			<Flex>
				{hasEditIcon && (
					<PenIconButton
						onClick={open}
						light={variant !== 'default'}
					/>
				)}
				{includeCloseButton && (
					<CloseIconButton
						onClick={close}
						light={variant !== 'default'}
					/>
				)}
			</Flex>
		</TopButtonsContainer>
	);
};
