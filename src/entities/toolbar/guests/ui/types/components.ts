import { Order, OrderGroupByDay } from 'entities/orders';
import { ReactNode } from 'react';
import { CustomError } from 'shared/api';
import { WithPreloaderHOC } from 'shared/ui/spinner';

export interface GuestsCardProps {
	select?: (selectedId: number) => void;
	order: Order;
}

export interface GuestsPanelProps {
	children: ReactNode;
}

export interface GuestsCardsListProps extends WithPreloaderHOC {
	orders: Order[];
	select?: (selectedId: number) => void;
}

export interface GuestsTabProps {
	select?: (selectedId: number) => void;
	error: CustomError | null;
	isLoading: boolean;
}

export interface GroupedGuestsCardsListProps extends WithPreloaderHOC {
	select?: (selectedId: number) => void;
	orderGroups: OrderGroupByDay[];
}

export interface GuestsGroupProps {
	select?: (selectedId: number) => void;
	orderGroup: OrderGroupByDay;
}
