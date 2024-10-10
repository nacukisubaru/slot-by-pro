import { FC } from 'react';
import { GuestCardContainer } from '../styles/card';
import { GuestsCard } from './GuestCard';
import { GuestsCardsListProps } from '../types/components';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { withPreloader } from 'shared/ui/spinner';

const GuestsCardsListComponent: FC<GuestsCardsListProps> = ({
	orders,
	select,
}) => {
	return (
		<GuestCardContainer>
			{orders.length ? (
				orders.map(order => {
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
				})
			) : (
				<Flex $justify="center" $height="100%" $alignItems="center">
					<Typography mode={'large'}>Нет данных</Typography>
				</Flex>
			)}
		</GuestCardContainer>
	);
};

export const GuestsCardsList = withPreloader(GuestsCardsListComponent);
