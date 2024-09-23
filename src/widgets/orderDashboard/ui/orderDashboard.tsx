import { OrderDetail } from 'features/orders/orderDetail';
import { Container, MarginLeft } from './styles';
import { OrderInfoProvider } from 'entities/orders';
import { FC } from 'react';
import { usePaginationFilter } from 'shared/lib/pagination';
import { Booking } from 'widgets/booking';
import { OrderPlaceHolder } from './orderPlaceHolder';
import { OrderDashboardProps } from './types';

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
	orderDetailTitle,
	orderDetailInfoTitle,
	softDesign = false,
}) => {
	const paginationFilter = usePaginationFilter();

	return (
		<OrderInfoProvider>
			<Container>
				<Booking
					fetchDataAfterBooking={
						fetchDataAfterBooking
							? paginationFilter?.fetchDataWithDispatch
							: undefined
					}
					resetPersonAfterClose={true}
				/>
				<MarginLeft $left={marginLeft}>{children}</MarginLeft>
				<OrderDetail
					goToBookingBtn={goToBooking}
					fetchData={paginationFilter?.fetchDataWithDispatch}
					includeButtons={includeOrderDetailButtons}
					maxHeightPanel={maxHeightOrderDetail}
					includePenButton={includePenButtonInOrderDetail}
					includeContactInfo={includeContactInfo}
					includeCloseButton={includeCloseButtonInOrderDetail}
					orderIsVisit={orderIsVisit}
					title={orderDetailTitle}
					infoTitle={orderDetailInfoTitle}
					softDesign={softDesign}
				/>
				<OrderPlaceHolder placeholder={placeholder} />
			</Container>
		</OrderInfoProvider>
	);
};
