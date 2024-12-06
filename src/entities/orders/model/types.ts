import { Resource } from 'entities/hallmap/model/types';
import { Person } from 'entities/person';
import { CustomError } from 'shared/api';

export type Status =
	| 'new'
	| 'appointed'
	| 'visit_started'
	| 'visit_ended'
	| 'visit_missed'
	| 'waiting_list'
	| 'cancelled'
	| 'in_progress'
	| 'visit_missed';

export enum State {
	WAITING = 'waiting',
	DELAY = 'delay',
	ENDING = 'ending',
	EXCEEDING = 'exceeding',
	BUSY = 'busy',
}

type SortBy = 'dt_start';

export interface OrdersByDateTimeParams {
	dt_start?: string;
	status?: Status;
}

export interface Filter {
	appointment__resources?: string[];
	participants_count__gte?: string;
	participants_count__lte?: string;
	tags?: string[];
	status?: Status[];
	places?: string[];
	dt_start__gte?: string;
	dt_end__lte?: string;
	page?: number;
	is_confirmed?: boolean[] | boolean;
	ordering?: SortBy;
	search?: string;
	[key: string]: any;
}

export interface OrdersByStatusParams {
	status: Status;
}

export interface OrdersResponce {
	results: Order[];
	stats: {
		appointments: number | null;
		participants: number | null;
	}
}

export interface PostOrderResponce {
	order: Order[];
	status: number;
	errors: string;
}

export interface OrderGroup {
	date: string;
	orders: {
		time: string;
		ordersList: Order[];
	}[];
}

export interface OrderGroupByDay {
	date: string;
	orders: Order[];
}

export interface OrdersState {
	orders: Order[];
	waitingOrders: Order[];
	ordersGroups: OrderGroup[];
	ordersByTable: Order[];
	orderDetail: Order | null;
	ordersDelayed: Order[];
	ordersByVisit: Order[];
	ordersByPerson: Order[];
	ordersByDate: OrderGroup[];
	orderVisit: Order | null;
	orderBookingData: OrderBookingData;
	bookingThreadMod?: boolean;
	bookingApplicationMod?: boolean;
	selectedOrderId: number;
	loadedTable: string | null;
	loading: boolean;
	loadingDetail: boolean;
	loadingOrderGroups: boolean;
	loadingWaitingOrders: boolean;
	loadingOrderVisit: boolean;
	loadingOrdersByPerson: boolean;
	loadingError: string;
	loadingNext: boolean;
	ordersDelayedNext: Order[];
	ordersWaitingNext: OrderGroup[];
	ordersSearchNext: string;
	errorOrdersByPerson: CustomError | null;
	error: CustomError | null;
	stats: {
		appointments: number | null | string;
		participants: number | null | string;
	}
}

export interface OrderBookingData {
	id?: number;
	notes: string;
	person: OrderBookingPerson;
	tags: string[];
	dt_start: string;
	duration: number;
	participants_count: number;
	resources: number[];
	bypass: boolean;
	idempotencyKey?: string;
	auto_start_visit?: boolean;
}

export type TFieldsForUpdateOrder = Partial<
	Omit<OrderBookingData, 'dt_start' | 'id'>
> & { dt_start: string };

export interface OrderBookingPerson
	extends Omit<Person, 'id' | 'email' | 'uid' | 'dt_created'> {
	id?: number;
}

export type Appointment = {
	id: number;
	resources: Resource[];
	uid: string;
	dt_created: string;
	dt_start: string;
	dt_end: string;
	duration: number;
	participants_count: number;
	dt_visit_start: string;
	dt_visit_end: string;
	hold_resources: boolean;
	bypass: boolean;
};

export type Order = {
	id: number;
	appointment: Appointment;
	person: Person;
	uid: string;
	dt_created: string;
	dt_start: string;
	dt_end: string;
	duration: number;
	participants_count: number;
	prepayment_amount: number | null;
	prepayment_method: string;
	has_preorder: boolean;
	notes: string;
	status: Status;
	state: State;
	tags: string[];
	[key: string]: any;
};
