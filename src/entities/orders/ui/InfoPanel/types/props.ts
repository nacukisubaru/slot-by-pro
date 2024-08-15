import { Appointment } from "entities/orders/model/types";
import { Person } from "entities/person";

export interface OrderReservationInfoProps {
    appointment: Appointment,
    notes: string
}

export interface OrderPersonInfoProps {
    person: Person
}