import { OrderFilterCard } from 'features/orders/orderFilterCard';
import { OrderFilterManager } from 'features/orders/orderFilterManager';
import { ModalProvider } from 'shared/ui/modal';

export const OrderFilterPanel = () => {
	return (
		<ModalProvider>
			<OrderFilterCard />
			<OrderFilterManager />
		</ModalProvider>
	);
};
