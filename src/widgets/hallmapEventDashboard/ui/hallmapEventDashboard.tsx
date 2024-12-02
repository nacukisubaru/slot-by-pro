import { OrderDetail } from 'widgets/orderDetail';
import { Container } from './styles';
import { Guests } from 'features/hallmapToolbar/guests';
import { HallmapManager } from 'features/hallmapManager';
import { Booking } from 'widgets/booking';
import { OrderInfoProvider } from 'entities/orders';

export const HallmapEventDashboard = () => {
	return (
		<Container>
			<OrderInfoProvider>
				<HallmapManager />
				<OrderDetail includePenButtonInPerson={false} />
				<Guests />
				<Booking resetPersonAfterClose={true} />
			</OrderInfoProvider>
		</Container>
	);
};
