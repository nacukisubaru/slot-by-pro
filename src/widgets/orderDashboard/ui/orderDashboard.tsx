import { OrderDetail } from 'features/orders/orderDetail';
import { Container, MarginLeft } from './styles';
import { OrderInfoProvider } from 'entities/orders';
import { FC, ReactNode } from 'react';
import { usePaginationFilter } from 'shared/lib/pagination';
import { PaginationHook } from 'shared/lib/pagination';
import { Booking } from 'widgets/booking';
import { OrderPlaceHolder } from './orderPlaceHolder';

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
	orderIsVisit?: boolean;
	fetchDataAfterBooking?: boolean;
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
	orderIsVisit = false,
	fetchDataAfterBooking = true,
}) => {
	const { fetchDataWithDispatch } = usePaginationFilter() as PaginationHook;
	return (
		<OrderInfoProvider>
			<Container>
				<Booking
					fetchDataAfterBooking={
						fetchDataAfterBooking
							? fetchDataWithDispatch
							: undefined
					}
				/>
				<MarginLeft $left={marginLeft}>{children}</MarginLeft>
				<OrderDetail
					goToBookingBtn={goToBooking}
					fetchData={fetchDataWithDispatch}
					includeButtons={includeOrderDetailButtons}
					maxHeightPanel={maxHeightOrderDetail}
					includePenButton={includePenButtonInOrderDetail}
					includeContactInfo={includeContactInfo}
					includeCloseButton={includeCloseButtonInOrderDetail}
					orderIsVisit={orderIsVisit}
				/>
				<OrderPlaceHolder placeholder={placeholder} />
			</Container>
		</OrderInfoProvider>
	);
};
