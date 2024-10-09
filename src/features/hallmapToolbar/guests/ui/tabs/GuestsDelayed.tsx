import { FC } from 'react';
import { GuestsTabProps } from 'entities/toolbar/guests/ui/types/components';
import { selectOrdersDelayed } from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { GuestsCardsList } from 'entities/toolbar/guests';

export const GuestsDelayed: FC<GuestsTabProps> = ({ select }) => {
	const ordersDelayed = useAppSelector(selectOrdersDelayed);

	return <GuestsCardsList orders={ordersDelayed} select={select} />;
};
