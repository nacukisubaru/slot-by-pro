import { Order, OrderGroupByDay, State } from 'entities/orders';
import { ReactNode } from 'react';
import { CustomError } from 'shared/api';
import { WithPreloaderHOC } from 'shared/ui/spinner';

export interface GuestVisit {
	visitStart: string;
	visitEnd: string;
}

export interface GuestsCardProps {
	id: number;
	guestName: string;
	guestVisit: GuestVisit;
	guestQuantity: number;
	tables: string[];
	select?: (selectedId: number) => void;
	orderState: State;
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
