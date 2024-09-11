import { Order } from 'entities/orders';
import { Filters } from 'shared/lib/pagination';

export interface OrderDetailProps {
	goToBookingBtn?: boolean;
	fetchData?: (filtersParam?: Filters) => void;
	includeButtons?: boolean;
	maxHeightPanel?: string;
	includePenButton?: boolean;
	includeContactInfo?: boolean;
	includeCloseButton?: boolean;
	orderIsVisit?: boolean;
}

export interface OrderDetailButtonsProps {
	order: Order | null;
	goToBookingBtn?: boolean;
	fetchData?: (filtersParam?: Filters) => void;
}
