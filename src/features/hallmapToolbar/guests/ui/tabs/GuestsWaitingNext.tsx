import { FC } from 'react';
import { GuestsCard } from 'entities/toolbar/guests/ui/components/GuestCard';
import { GuestsTime, GuestsTitle } from '../styles';
import { Order } from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { selectOrdersSearchNext } from 'entities/orders/model/selectors';

type Props = {
    select?: (selectedId: number) => void;
    orders: {
        time: string;
        ordersList: Order[];
    }[];
    isEmpty: boolean;
}

export const GuestsWaitingNext: FC<Props> = ({ select, orders, isEmpty }) => {
    const ordersSearch = useAppSelector(selectOrdersSearchNext);

    const hasSearchRequest = Boolean(ordersSearch.trim());

    if (isEmpty) {
        return null;
    }


    return (
        <>
            {!hasSearchRequest && <GuestsTitle variant="main">Ожидаются</GuestsTitle>}
            {orders?.filter(timeGroup => timeGroup.ordersList?.length).map(timeGroup => {
                return (
                    <>
                        {!hasSearchRequest && <GuestsTime variant="main">{timeGroup.time}</GuestsTime>}
                        {timeGroup.ordersList.map(order => (
                            <GuestsCard key={order.id} select={select} order={order} />
                        ))}
                    </>
                )
            })}
        </>
    );
};
