import { Order } from 'entities/orders';
import { Filters } from 'shared/lib/pagination';

export interface OrderDetailProps {
	goToBookingBtn?: boolean;
	fetchData?: (filtersParam?: Filters) => void;
	includeButtons?: boolean;
}

export interface OrderDetailButtonsProps extends OrderDetailProps {
	order: Order | null;
	goToBookingBtn?: boolean;
}
