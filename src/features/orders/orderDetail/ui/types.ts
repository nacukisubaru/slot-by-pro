import { Order } from 'entities/orders';
import { ReactNode } from 'react';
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
	title?: ReactNode | string;
	infoTitle?: string;
}

export interface OrderDetailButtonsProps {
	order: Order | null;
	goToBookingBtn?: boolean;
	fetchData?: (filtersParam?: Filters) => void;
}

export interface TopButtonsContainerProps {
	$colorVariant?: 'danger' | 'warning' | 'default';
}

export interface OrderDetailHeaderProps {
	includePenButton?: boolean;
	includeCloseButton?: boolean;
	title?: ReactNode | string;
	open: () => void;
	close: () => void;
}
