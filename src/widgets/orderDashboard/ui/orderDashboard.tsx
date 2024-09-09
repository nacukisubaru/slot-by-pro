import { OrderDetail } from 'features/orders/orderDetail';
import { Container, MarginLeft, TypographyContainer } from './styles';
import { useOrderInfo } from 'entities/orders';
import { Typography } from 'shared/ui/typography';
import { Flex } from 'shared/ui/flex';
import { FC, ReactNode } from 'react';
import { usePaginationFilter } from 'shared/lib/pagination';
import { PaginationHook } from 'shared/lib/pagination';

interface OrderDashboardProps {
	children: ReactNode;
	goToBooking?: boolean;
	marginLeft?: boolean;
	includeOrderDetailButtons?: boolean;
	maxHeightOrderDetail?: string;
	includePenButtonInOrderDetail?: boolean;
	placeholder?: string;
	includeContactInfo?: boolean;
	includeCloseButtonInOrderDetail?: boolean;
}

export const OrderDashboard: FC<OrderDashboardProps> = ({
	children,
	goToBooking = false,
	marginLeft = true,
	includeOrderDetailButtons = true,
	includePenButtonInOrderDetail = true,
	includeCloseButtonInOrderDetail = true,
	maxHeightOrderDetail = '',
	placeholder = '',
	includeContactInfo = true,
}) => {
	const { isOpen } = useOrderInfo();
	const { fetchDataWithDispatch } = usePaginationFilter() as PaginationHook;

	return (
		<Container>
			<MarginLeft $left={marginLeft}>{children}</MarginLeft>
			<OrderDetail
				goToBookingBtn={goToBooking}
				fetchData={fetchDataWithDispatch}
				includeButtons={includeOrderDetailButtons}
				maxHeightPanel={maxHeightOrderDetail}
				includePenButton={includePenButtonInOrderDetail}
				includeContactInfo={includeContactInfo}
				includeCloseButton={includeCloseButtonInOrderDetail}
			/>
			{!isOpen && (
				<Flex $justify="center" $alignItems="center">
					<TypographyContainer>
						<Typography colorVariant={'main'}>
							{placeholder}
						</Typography>
					</TypographyContainer>
				</Flex>
			)}
		</Container>
	);
};
