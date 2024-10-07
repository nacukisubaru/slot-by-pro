import { Order, State, Status } from 'entities/orders';
import { ReactNode } from 'react';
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
	buttonCallback?: (value: any) => void;
	select?: (selectedId: number) => void;
}
