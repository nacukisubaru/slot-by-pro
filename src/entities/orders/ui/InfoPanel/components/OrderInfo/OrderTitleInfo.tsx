import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { MarginBottom } from './styles';
import { Order, useOrderState } from 'entities/orders';
import { FC } from 'react';
import { OrderConfirm } from 'entities/orders/ui/ordersTableColumns/orderConfirm/orderConfirm';

interface OrderTitleInfoProps {
	order: Order | null;
	title?: string;
}

export const OrderTitleInfo: FC<OrderTitleInfoProps> = ({
	order,
	title = 'Бронирование',
}) => {
	const { isWaitingList } = useOrderState(order)

	return (
		<MarginBottom>
			{order && (
				<Flex $justify="space-between" $alignItems="baseline">
					<Typography mode="large" colorVariant={'main'}>
						{title} {order.id}
					</Typography>
					{!isWaitingList && <OrderConfirm order={order} mode="medium" />}
				</Flex>
			)}
		</MarginBottom>
	);
};
