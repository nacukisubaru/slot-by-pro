import { OrderDetail } from 'features/orders/orderDetail';
import { Container, MarginLeft, TypographyContainer } from './styles';
import { useOrderInfo } from 'entities/orders';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, ReactNode } from 'react';

interface OrderDashboardProps {
	children: ReactNode;
}

export const OrderDashboard: FC<OrderDashboardProps> = ({ children }) => {
	const { isOpen } = useOrderInfo();
	return (
		<Container>
			<MarginLeft>{children}</MarginLeft>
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
