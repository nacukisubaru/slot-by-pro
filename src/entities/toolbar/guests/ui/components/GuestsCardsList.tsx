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
				orders.map(order => (
					<GuestsCard key={order.id} select={select} order={order} />
				))
			) : (
				<Flex $justify="center" $height="100%" $alignItems="center">
					<Typography mode={'large'}>Нет данных</Typography>
				</Flex>
			)}
		</GuestCardContainer>
	);
};

export const GuestsCardsList = withPreloader(GuestsCardsListComponent);
