import { Appointment } from 'entities/orders';
import { Person } from 'entities/person';

export interface OrderReservationInfoProps {
	appointment: Appointment;
	notes: string;
}

export interface OrderPersonInfoProps {
	person: Person;
}
