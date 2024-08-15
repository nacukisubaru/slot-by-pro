import { Appointment, Order } from "entities/orders/model/types"
import { FC, useEffect, useState } from "react"
import { OrderReservationInfo } from "../ReservarionInfo/OrderReservationInfo";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { OrderPersonInfo } from "../PersonInfo/OrderPersonInfo";
import { WithPreloaderHOC } from "shared/ui/spinner";
import { OrderTags } from "./OrderTags";
//import { BasicCard } from "shared/ui/cards/basicCard";
import { 
    //CardContent, 
    OrderInfoContent } from "./styles";
import { Person } from "entities/person";

interface OrderInfoProps extends WithPreloaderHOC {
    order: Order | null
}

//TODO расскоментировать когда появится возможность прикрутить апи и редизайн
//const EnhancedTypography = withTypographyContainer(Typography);
const Title = withTypographyContainer(Typography, '16px');

export const OrderInfo: FC<OrderInfoProps> = ({ order }) => {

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
        <OrderInfoContent>
            {appointment && order && (
                <>
                    <div>
                        <Title mode="large" colorVariant={"main"}>Детали бронирования</Title>
                        <OrderReservationInfo appointment={appointment} notes={notes} />
                    </div>
                    {order.tags && order.tags.length > 0 && (
                        <OrderTags tags={order.tags} forOrder={true} />
                    )}
                </>
            )}

            {person && (
                <>
                    <div>
                        <Title mode="large" colorVariant={"main"}>Контактная информация</ Title>
                        <OrderPersonInfo person={person} />
                    </div>
                    {person.tags && person.tags.length > 0 && (
                        <OrderTags tags={person.tags} forOrder={false} />
                    )}
                </>
            )}
            
            {/* 
            TODO расскоментировать когда появится возможность прикрутить апи и редизайн
            <EnhancedTypography mode="small">Кол-во визитов</EnhancedTypography >
            <BasicCard variant="main">
                <BasicCard variant="default" fitContent={true}>
                    <CardContent>
                        <Typography>
                            14
                        </Typography>
                    </CardContent>
                </BasicCard>
            </BasicCard> */}
        </OrderInfoContent>
    );
}