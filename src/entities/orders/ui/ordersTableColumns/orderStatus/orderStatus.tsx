import { Order, statusesMap } from 'entities/orders';
import { FC } from 'react';
import { Typography } from 'shared/ui/typography';

export const OrderStatus: FC<{ order: Order }> = ({ order }) => {
	return <Typography>{statusesMap.get(order.status)}</Typography>;
};
