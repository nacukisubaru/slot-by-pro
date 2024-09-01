import { OrderDetail } from 'features/orders/orderDetail';
import { Container, MarginLeft, TypographyContainer } from './styles';
import { useOrderInfo } from 'entities/orders';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, ReactNode } from 'react';
import { usePaginationFilter } from 'shared/lib/pagination';

interface OrderDashboardProps {
	children: ReactNode;
	goToBooking?: boolean
}

export const OrderDashboard: FC<OrderDashboardProps> = ({
	children,
	goToBooking = false,
}) => {
	const { isOpen } = useOrderInfo();
	const { fetchDataWithDispatch } = usePaginationFilter();

	return (
		<Container>
			<MarginLeft>{children}</MarginLeft>
			<OrderDetail goToBookingBtn={goToBooking} fetchData={fetchDataWithDispatch} />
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
