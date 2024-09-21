import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { BasicCard } from 'shared/ui/cards/basicCard';
import { MarginBottom } from './styles';
import { Order } from 'entities/orders';
import { FC } from 'react';

interface OrderTitleInfoProps {
	order: Order | null;
	title?: string;
}

export const OrderTitleInfo: FC<OrderTitleInfoProps> = ({ 
	order,
	title = 'Детали бронирования',
}) => {
	return (
		<MarginBottom>
			{order && (
				<Flex $justify="space-between" $alignItems="baseline">
					<Typography mode="large" colorVariant={'main'}>
						{title}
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
