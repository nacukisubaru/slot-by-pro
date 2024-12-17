import { FC, Fragment } from 'react';
import { GuestsCard } from 'entities/toolbar/guests/ui/components/GuestCard';
import { GuestsTime, GuestsTitle } from '../styles';
import { Order } from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { selectSelectedDate } from 'entities/toolbar/timeslots';
import { formatWithLocale } from 'shared/lib/datepicker';

type Props = {
    select?: (selectedId: number) => void;
    orders: {
        time: string;
        ordersList: Order[];
    }[];
    isEmpty: boolean;
    search: string;
}

export const GuestsDate: FC<Props> = ({ select, orders, isEmpty, search }) => {
    const selectedDate = useAppSelector(selectSelectedDate);

    const filteredOrders = orders?.map(timeGroup => {
        if (search?.trim()) {
            return {
                ...timeGroup,
                ordersList: timeGroup.ordersList.filter(order => {
                    if (order?.person?.name?.toLowerCase().includes(search?.toLowerCase()) || order?.person?.phone?.replace(/^\d/, '').toLowerCase().includes(search?.toLowerCase())) {
                        return true;
                    }

                    return false;
                })
            };
        }


        return timeGroup;
    })

    const count = filteredOrders.reduce((count, group) => count + group.ordersList.length, 0);
    const persons = filteredOrders.reduce((count, group) => count + group.ordersList?.reduce((orderPersons, order) => orderPersons + order.participants_count, 0), 0);

    if (isEmpty) {
        return null;
    }


    return (
        <>
            <GuestsTitle variant="main">ОЖИДАЮТСЯ {formatWithLocale(selectedDate, 'dd.MM.yyyy (E)')} {count}/{persons}</GuestsTitle>
            {filteredOrders?.filter(timeGroup => timeGroup.ordersList?.length).map(timeGroup => {
                return (
                    <Fragment key={timeGroup.time}>
                        <GuestsTime variant="main">{timeGroup.time}</GuestsTime>
                        {timeGroup.ordersList.map((order, index) => (
                            <GuestsCard id={index === 0 ? `group-${timeGroup.time}` : undefined} key={order.id} select={select} order={order} />
                        ))}
                    </Fragment>
                )
            })}
        </>
    );
};
