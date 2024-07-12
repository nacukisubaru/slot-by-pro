import { Appointment, Person } from "entities/orders/model/types";

export interface OrderReservationInfoProps {
    appointment: Appointment,
    notes: string
}

export interface OrderPersonInfoProps {
    person: Person
}