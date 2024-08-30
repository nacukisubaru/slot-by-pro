import { AsyncThunk } from '@reduxjs/toolkit';
import { getWaitingOrders } from 'entities/orders';
import { OrderWaitingList } from 'features/orders/orderWaitingList';
import { PaginationFilterProvider } from 'shared/ui/pagination';
import { DashboardContainer } from 'widgets/dashboardContainer';
import { OrderDashboard } from 'widgets/orderDashboard';
import { OrderFilterPanel } from 'widgets/orderFilterPanel';

export const WaitingList = () => {
	return (
		<DashboardContainer>
			<PaginationFilterProvider
				fetchData={getWaitingOrders as AsyncThunk<any, any, any>}
			>
				<OrderFilterPanel />
				<OrderDashboard>
					<OrderWaitingList />
				</OrderDashboard>
			</PaginationFilterProvider>
		</DashboardContainer>
	);
};
