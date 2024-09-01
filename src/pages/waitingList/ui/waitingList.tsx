import { AsyncThunk } from '@reduxjs/toolkit';
import { getWaitingOrders } from 'entities/orders';
import { OrderWaitingList } from 'features/orders/orderWaitingList';
import { PaginationFilterProvider } from 'shared/ui/pagination';
import { DashboardContainer } from 'widgets/dashboardContainer';
import { OrderDashboard } from 'widgets/orderDashboard';
import { WaitingOrdersFilterPanel } from 'widgets/waitingOrdersFilterPanel';

export const WaitingList = () => {
	return (
		<DashboardContainer>
			<PaginationFilterProvider
				fetchData={getWaitingOrders as AsyncThunk<any, any, any>}
			>
				<WaitingOrdersFilterPanel />
				<OrderDashboard goToBooking={true}>
					<OrderWaitingList />
				</OrderDashboard>
			</PaginationFilterProvider>
		</DashboardContainer>
	);
};
