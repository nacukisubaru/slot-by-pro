import { Appointment, Order, Person } from "entities/orders/model/types"
import { FC, useEffect, useState } from "react"
import { OrderReservationInfo } from "./OrderReservationInfo";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { OrderPersonInfo } from "./OrderPersonInfo";
import { WithPreloaderHOC } from "shared/ui/spinner";

interface OrderInfoProps extends WithPreloaderHOC {
    order: Order | undefined
}

export const OrderInfo: FC<OrderInfoProps> = ({order}) => {
    const Title = withTypographyContainer(Typography, '16px');

    const [appointment, setAppointment] = useState<Appointment | null>(null);
    const [notes, setNotes] = useState<string>('');

    const [person, setPerson] = useState<Person | null>(null);

    useEffect(() => {
        if (order) {
            const { appointment, person, notes } = order;
            if (appointment) {
                setAppointment(appointment);
            }
            if (person) {
                setPerson(person);
            }

            if (notes) {
                setNotes(notes);
            }
        }
    }, [order]);

    return (
        <>
            {appointment && (
                <div>
                    <Title mode="large" isMainColor={true}>Детали бронирования</Title>
                    <OrderReservationInfo appointment={appointment} notes={notes} />
                </div>
            )}
        
            {person && (
                <div>
                    <Title mode="large" isMainColor={true}>Контактная информация</ Title>
                    <OrderPersonInfo person={person} />
                </div>
            )}
        </>

        
    );
}