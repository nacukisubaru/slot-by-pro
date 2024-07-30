import { Resource } from "entities/hallmap/model/types";

type Status = 'new' | 'appointed' | 'visit_started' | 'visit_ended' | 'visit_missed' | 'waiting_list' | 'canceled' | 'in_progress';

export interface OrdersByDateTimeParams {
    dt_start: string
}

export interface OrdersByStatusParams {
    status: Status
}

export interface OrdersResponce {
    results: Order[];
}

export interface OrdersState {
    orders: Order[],
    ordersDelayed: Order[],
    ordersByVisit: Order[],
    quantityOrdersByStatus: number,
    quantityDelayedOrders: number,
    loading: boolean,
    error: unknown | null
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

export type Person = {
    id: number;
    uid: string;
    dt_created: string;
    name: string;
    phone: string;
    email: string;
    notes: string;
    tags: string[];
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
    status: 'new' | 'confirmed' | 'cancelled';
    tags: string[];
};