import { Order, Status } from 'entities/orders';
import { ReactNode } from 'react';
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

export interface TopButtonsContainerProps {
	$colorVariant?: 'danger' | 'warning' | 'default' | 'info';
	$roundedBorders?: boolean;
}

export interface OrderDetailHeaderProps {
	includePenButton?: boolean;
	includeCloseButton?: boolean;
	roundedBorders?: boolean;
	status: Status;
	open: () => void;
	close: () => void;
}
