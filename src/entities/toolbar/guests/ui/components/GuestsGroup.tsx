import { GuestsCard } from './GuestCard';
import { FC } from 'react';
import { GuestsGroupProps } from '../types/components';
import { OrderDateHeader } from 'features/orders/ordersTableList';

export const GuestsGroup: FC<GuestsGroupProps> = ({ orderGroup, select }) => {
	return (
		<>
			<OrderDateHeader date={orderGroup.date} />
			{orderGroup.orders.map(order => (
				<GuestsCard key={order.id} select={select} order={order} />
			))}
		</>
	);
};
