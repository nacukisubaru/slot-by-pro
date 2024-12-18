import { FC, Fragment } from 'react';
import { GuestsCard } from 'entities/toolbar/guests/ui/components/GuestCard';
import { GuestsTime, GuestsTitle } from '../styles';
import { Order } from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { selectSelectedDate } from 'entities/toolbar/timeslots';
import { formatWithLocale } from 'shared/lib/datepicker';
import { selectOrdersSearchNext } from 'entities/orders/model/selectors';

type Props = {
    select?: (selectedId: number) => void;
    orders: {
        time: string;
        ordersList: Order[];
    }[];
    isEmpty: boolean;
}

export const GuestsDate: FC<Props> = ({ select, orders, isEmpty }) => {
    const selectedDate = useAppSelector(selectSelectedDate);
    const ordersSearch = useAppSelector(selectOrdersSearchNext);

    const count = orders.reduce((count, group) => count + group.ordersList.length, 0);
    const persons = orders.reduce((count, group) => count + group.ordersList?.reduce((orderPersons, order) => orderPersons + order.participants_count, 0), 0);

    const hasSearchRequest = Boolean(ordersSearch.trim());

    if (isEmpty) {
        return null;
    }


    return (
        <>
            {!hasSearchRequest && <GuestsTitle variant="main">ОЖИДАЮТСЯ {formatWithLocale(selectedDate, 'dd.MM.yyyy (E)')} {count}/{persons}</GuestsTitle>}
            {orders?.filter(timeGroup => timeGroup.ordersList?.length).map(timeGroup => {
                return (
                    <Fragment key={timeGroup.time}>
                        {!hasSearchRequest && <GuestsTime variant="main">{timeGroup.time}</GuestsTime>}
                        {timeGroup.ordersList.map((order, index) => (
                            <GuestsCard id={index === 0 ? `group-${timeGroup.time}` : undefined} key={order.id} select={select} order={order} />
                        ))}
                    </Fragment>
                )
            })}
        </>
    );
};
