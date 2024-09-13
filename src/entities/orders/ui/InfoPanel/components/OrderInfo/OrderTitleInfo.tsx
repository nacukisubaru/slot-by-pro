import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { MarginBottom } from './styles';
import { Order } from 'entities/orders';
import { FC } from 'react';

export const OrderTitleInfo: FC<{ order: Order | null }> = ({ order }) => {
	return (
		<MarginBottom>
			{order && (
				<Flex $justify="space-between" $alignItems="baseline">
					<Typography mode="large" colorVariant={'main'}>
						Детали бронирования
					</Typography>
					<BasicCard
						fitContent={true}
						styles={{ padding: '0px 15px' }}
					>
						<Typography colorVariant={'main'}>
							{order.id}
						</Typography>
					</BasicCard>
				</Flex>
			)}
		</MarginBottom>
	);
};
