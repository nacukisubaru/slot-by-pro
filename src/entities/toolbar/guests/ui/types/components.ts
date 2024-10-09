import { Order, OrderDayGroup } from 'entities/orders';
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
}

export interface GuestsPanelProps {
	children: ReactNode;
}

export interface GuestsCardsListProps {
	orders: Order[];
	buttonCallback?: (value: any) => void;
	select?: (selectedId: number) => void;
}

export interface GuestsProps extends WithPreloaderHOC {
	select?: (selectedId: number) => void;
	error: CustomError | null;
	isLoading: boolean;
}

export interface GroupedGuestsCardsListProps {
	select?: (selectedId: number) => void;
	orderGroups: OrderDayGroup[];
}
