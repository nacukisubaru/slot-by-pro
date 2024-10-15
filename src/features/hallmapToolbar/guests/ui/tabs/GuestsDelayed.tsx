import { FC } from 'react';
import { GuestsTabProps } from 'entities/toolbar/guests/ui/types/components';
import {
	selectOrdersDelayed,
	selectOrdersDelayedLoader,
	selectOrdersError,
} from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { GuestsCardsList } from 'entities/toolbar/guests';

export const GuestsDelayed: FC<GuestsTabProps> = ({ select }) => {
	const ordersDelayed = useAppSelector(selectOrdersDelayed);
	const error = useAppSelector(selectOrdersError);
	const isLoading = useAppSelector(selectOrdersDelayedLoader);

	return (
		<GuestsCardsList
			orders={ordersDelayed}
			select={select}
			isLoading={isLoading}
			error={error}
		/>
	);
};
