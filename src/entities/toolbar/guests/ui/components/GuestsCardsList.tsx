import { FC } from 'react';
import { GuestCardContainer } from '../styles/card';
import { GuestsCard } from './GuestCard';
import { GuestsCardsListProps } from '../types/components';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { useAppSelector } from 'shared/lib/store';
import { selectLoadingError } from 'entities/orders/model/selectors';

const GuestsCardsListComponent: FC<GuestsCardsListProps> = ({
	orders,
	select,
}) => {
	const loadingError = useAppSelector(selectLoadingError)

	return (
		<GuestCardContainer>
			{orders.length ? (
				orders.map(order => (
					<GuestsCard key={order.id} select={select} order={order} />
				))
			) : (
				<Flex $justify="center" $height="100%" $alignItems="center">
					<Typography mode={'large'}>{loadingError || 'Нет данных'}</Typography>
				</Flex>
			)}
		</GuestCardContainer>
	);
};

export const GuestsCardsList = GuestsCardsListComponent;
