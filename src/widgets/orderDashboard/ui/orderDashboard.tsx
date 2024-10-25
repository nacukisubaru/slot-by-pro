import { OrderDetail } from 'widgets/orderDetail';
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
	orderDetailInfoTitle,
	softDesign = false,
	newApplicationBtn = false,
	updateOrderInPersonModal,
}) => {
	const paginationFilter = usePaginationFilter();

	const fetchData = () => {
		if (
			fetchDataAfterBooking &&
			paginationFilter &&
			Object.entries(paginationFilter.filters).length > 3
		) {
			return paginationFilter?.fetchDataWithDispatch();
		}
		return false;
	};

	return (
		<OrderInfoProvider>
			<Container>
				<Booking
					fetchDataAfterBooking={fetchData}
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
					infoTitle={orderDetailInfoTitle}
					softDesign={softDesign}
					updateOrderInPersonModal={updateOrderInPersonModal}
				/>
				<OrderPlaceHolder 
					placeholder={placeholder} 
					newApplicationBtn={newApplicationBtn} 
				/>
			</Container>
		</OrderInfoProvider>
	);
};
