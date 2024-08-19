import { OrdersTableList } from 'features/orders/ordersTableList';
import { OrderDetail } from 'features/orders/orderDetail';
import { Container, MarginLeft } from './styles';

export const OrderDashboard = () => {
	return (
		<Container>
			<MarginLeft>
				<OrdersTableList />
			</MarginLeft>
			<OrderDetail />
		</Container>
	);
};
