import { Appointment, Order, Person } from "entities/orders/model/types"
import { FC, ReactNode, useEffect, useRef, useState } from "react"
import { OrderReservationInfo } from "./ReservarionInfo/OrderReservationInfo";
import { Typography, withTypographyContainer } from "shared/ui/typography";
import { OrderPersonInfo } from "./PersonInfo/OrderPersonInfo";
import { WithPreloaderHOC } from "shared/ui/spinner";
import { OrderTags } from "./OrderTags";
import { BasicCard } from "shared/ui/cards/basicCard";
import { CardContent, OrderInfoContent } from "../styles/content";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { getTagsForOrder, getTagsForPerson, selectTagsForOrder, selectTagsForPerson } from "entities/tags";

interface OrderInfoProps extends WithPreloaderHOC {
    order: Order | null
}

const EnhancedTypography = withTypographyContainer(Typography);
const Title = withTypographyContainer(Typography, '16px');

//TO DO refactor возможно card выделить в shared
interface CardProps {
    children: ReactNode,
    fitContent?: boolean
}

const Card: FC<CardProps> = ({ children, fitContent = true }) => {
    return (
        <BasicCard variant="default" fitContent={fitContent}>
            <CardContent>
                <Typography>
                    {children}
                </Typography>
            </CardContent>
        </BasicCard>
    );
};

export const OrderInfo: FC<OrderInfoProps> = ({ order }) => {

    const [appointment, setAppointment] = useState<Appointment | null>(null);
    const [notes, setNotes] = useState<string>('');
    const [person, setPerson] = useState<Person | null>(null);
    const dispatch = useAppDispatch();

    const tagsForOrder = useAppSelector(selectTagsForOrder);
    const tagsForPerson = useAppSelector(selectTagsForPerson);
    
    const prevTagsForOrder = useRef<typeof tagsForOrder | null>(null);
    const prevTagsForPerson = useRef<typeof tagsForPerson | null>(null);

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

    useEffect(() => {
        if (order) {
            if (!tagsForPerson.length && prevTagsForPerson.current !== tagsForPerson) {
                dispatch(getTagsForPerson());
            }

            if (!tagsForOrder.length && prevTagsForOrder.current !== tagsForOrder) {
                dispatch(getTagsForOrder());
            }

            prevTagsForOrder.current = tagsForOrder;
            prevTagsForPerson.current = tagsForPerson;
        }
    }, [dispatch, tagsForOrder, tagsForPerson, order]);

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

            <EnhancedTypography mode="small">Кол-во визитов</EnhancedTypography >
            <BasicCard variant="main">
                <Card>14</Card>
            </BasicCard>
        </OrderInfoContent>
    );
}