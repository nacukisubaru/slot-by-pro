import { FC } from 'react';
import { GuestsCard } from 'entities/toolbar/guests/ui/components/GuestCard';
import { GuestsTitle } from '../styles';
import { Order } from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { selectOrdersSearchNext } from 'entities/orders/model/selectors';

type Props = {
    select?: (selectedId: number) => void;
    orders: Order[];
    isEmpty: boolean;
}

export const GuestsDelayedNext: FC<Props> = ({ select, orders, isEmpty }) => {
    const ordersSearch = useAppSelector(selectOrdersSearchNext);

    const hasSearchRequest = Boolean(ordersSearch.trim());

    if (isEmpty) {
        return null;
    }

    return (
        <>
            {!hasSearchRequest && <GuestsTitle variant="danger">ОПАЗДЫВАЮТ</GuestsTitle>}
            {orders.map(order => (
                <GuestsCard key={order.id} select={select} order={order} />
            ))}
        </>
    );
};
