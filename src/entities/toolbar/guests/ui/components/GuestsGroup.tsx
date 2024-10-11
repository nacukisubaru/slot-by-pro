import { GuestsCard } from './GuestCard';
import { FC } from 'react';
import { GuestsGroupProps } from '../types/components';
import { OrderDateHeader } from 'features/orders/ordersTableList';

export const GuestsGroup: FC<GuestsGroupProps> = ({ orderGroup, select }) => {
	return (
		<>
			<OrderDateHeader date={orderGroup.date} />
			{orderGroup.orders.map(order => {
				return (
					<GuestsCard
						id={order.id}
						key={order.id}
						guestName={order.person.name}
						guestVisit={{
							visitStart: order.appointment?.dt_start,
							visitEnd: order.appointment?.dt_end,
						}}
						guestQuantity={order.participants_count}
						tables={order?.appointment?.resources.map(
							resource => resource.name,
						)}
						select={select}
						orderState={order.state}
					/>
				);
			})}
		</>
	);
};
