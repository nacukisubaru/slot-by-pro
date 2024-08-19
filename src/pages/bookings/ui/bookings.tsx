import { DashboardContainer } from 'widgets/dashboardContainer';
import { OrderDashboard } from 'widgets/orderDashboard';
import { OrderFilterPanel } from 'widgets/orderFilterPanel';

export const Bookings = () => {
	return (
		<DashboardContainer>
			<OrderFilterPanel />
			<OrderDashboard />
		</DashboardContainer>
	);
};
