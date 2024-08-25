import { OrdersTableList } from 'features/orders/ordersTableList';
import { OrderDetail } from 'features/orders/orderDetail';
import { Container, MarginLeft, TypographyContainer } from './styles';
import { useOrderInfo } from 'entities/orders';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';

export const OrderDashboard = () => {
	const { isOpen } = useOrderInfo();
	return (
		<Container>
			<MarginLeft>
				<OrdersTableList />
			</MarginLeft>
			<OrderDetail />
			{!isOpen && (
				<Flex $justify="center" $alignItems="center">
					<TypographyContainer>
						<Typography colorVariant={'main'}>
							Нажмите на карточку, которая вас интересует, чтобы
							вы смогли увидеть более полную информацию о
							бронировании
						</Typography>
					</TypographyContainer>
				</Flex>
			)}
		</Container>
	);
};
