import { Order } from 'entities/orders';
import { TUpdateOrderType } from 'entities/person';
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
	updateOrderInPersonModal?: TUpdateOrderType;
}

export interface OrderDetailButtonsProps {
	order: Order | null;
	goToBookingBtn?: boolean;
	fetchData?: (filtersParam?: Filters) => void;
}

export type TopButtonsContainerVariants =
	| 'danger'
	| 'warning'
	| 'default'
	| 'danger-default';

export interface TopButtonsContainerProps {
	$colorVariant?: TopButtonsContainerVariants;
	$roundedBorders?: boolean;
}

export interface OrderDetailHeaderProps {
	includePenButton?: boolean;
	includeCloseButton?: boolean;
	roundedBorders?: boolean;
	order: Order;
	open: () => void;
	close: () => void;
}

export interface OrderDetailHeaderTitleProps {
	order: Order;
	variant: TopButtonsContainerVariants;
}

export interface OrderDetailHeaderTimerProps {
	order: Order;
	variant: TopButtonsContainerVariants;
}
