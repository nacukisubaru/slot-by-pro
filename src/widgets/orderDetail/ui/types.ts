import { Order, State } from 'entities/orders';
import { Filters } from 'shared/lib/pagination';

export interface OrderDetailProps {
	goToBookingBtn?: boolean;
	fetchData?: (filtersParam?: Filters) => void;
	includeButtons?: boolean;
	maxHeightPanel?: string;
	includePenButton?: boolean;
	includePenButtonInPerson?: boolean;
	includeContactInfo?: boolean;
	includeCloseButton?: boolean;
	orderIsVisit?: boolean;
	infoTitle?: string;
	softDesign?: boolean;
}

export interface OrderDetailButtonsProps {
	order: Order | null;
	goToBookingBtn?: boolean;
	fetchData?: (filtersParam?: Filters) => void;
}

export type TContainerVariant = 'danger' | 'warning' | 'default';

export interface TopButtonsContainerProps {
	$colorVariant?: TContainerVariant;
	$roundedBorders?: boolean;
}

export interface OrderDetailHeaderProps {
	includePenButton?: boolean;
	includeCloseButton?: boolean;
	roundedBorders?: boolean;
	orderState: State;
	open: () => void;
	close: () => void;
}
