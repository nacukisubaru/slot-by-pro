import { OrderDetail } from 'features/orders/orderDetail';
import { Container, MarginLeft, TypographyContainer } from './styles';
import { useOrderInfo } from 'entities/orders';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, ReactNode, useEffect } from 'react';
import { usePaginationFilter } from 'shared/lib/pagination';
import { getTimeslots } from 'entities/toolbar/timeslots';
import { formatWithLocale } from 'shared/lib/datepicker';
import { useAppDispatch } from 'shared/lib/store';
import { PaginationHook } from 'shared/lib/pagination';

interface OrderDashboardProps {
	children: ReactNode;
	goToBooking?: boolean;
	marginLeft?: boolean;
	includeOrderDetailButtons?: boolean;
	maxHeightOrderDetail?: string;
	includePenButtonInOrderDetail?: boolean;
}

export const OrderDashboard: FC<OrderDashboardProps> = ({
	children,
	goToBooking = false,
	marginLeft = true,
	includeOrderDetailButtons = true,
	includePenButtonInOrderDetail = true,
	maxHeightOrderDetail = '',
}) => {
	const { isOpen } = useOrderInfo();
	const { fetchDataWithDispatch } = usePaginationFilter() as PaginationHook;
	const dispatch = useAppDispatch();

	useEffect(() => {
		dispatch(
			getTimeslots({
				date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd'),
			}),
		);
	}, [dispatch]);

	return (
		<Container>
			<MarginLeft $left={marginLeft}>{children}</MarginLeft>
			<OrderDetail
				goToBookingBtn={goToBooking}
				fetchData={fetchDataWithDispatch}
				includeButtons={includeOrderDetailButtons}
				maxHeightPanel={maxHeightOrderDetail}
				includePenButton={includePenButtonInOrderDetail}
			/>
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
