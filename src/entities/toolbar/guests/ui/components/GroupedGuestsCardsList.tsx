import { OrderDateHeader } from 'features/orders/ordersTableList/ui/headers/orderDateHeader/orderDateHeader';
import { GuestsCard } from './GuestCard';
import { FC } from 'react';
import { GroupedGuestsCardsListProps } from '../types/components';
import { GuestCardContainer } from '../styles/card';
import { Flex } from 'shared/ui/flex';
import { Typography } from 'shared/ui/typography';

export const GroupedGuestsCardsList: FC<GroupedGuestsCardsListProps> = ({
	select,
	orderGroups,
}) => {
	return (
		<GuestCardContainer>
			{orderGroups.length ? (
				orderGroups.map(orderGroup => {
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
											visitStart:
												order.appointment?.dt_start,
											visitEnd: order.appointment?.dt_end,
										}}
										guestQuantity={order.participants_count}
										tables={order?.appointment?.resources.map(
											resource => resource.name,
										)}
										select={select}
									/>
								);
							})}
						</>
					);
				})
			) : (
				<Flex $justify="center" $height="100%" $alignItems="center">
					<Typography mode={'large'}>Нет данных</Typography>
				</Flex>
			)}
		</GuestCardContainer>
	);
};
