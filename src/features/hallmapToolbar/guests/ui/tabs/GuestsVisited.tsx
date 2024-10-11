import { FC } from 'react';
import { GuestsTabProps } from 'entities/toolbar/guests/ui/types/components';
import {
	selectOrdersByVisit,
	selectOrdersError,
	selectOrdersLoader,
} from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { GuestsCardsList } from 'entities/toolbar/guests';

export const GuestsVisited: FC<GuestsTabProps> = ({ select }) => {
	const ordersByVisit = useAppSelector(selectOrdersByVisit);
	const error = useAppSelector(selectOrdersError);
	const isLoading = useAppSelector(selectOrdersLoader);

	return (
		<GuestsCardsList
			orders={ordersByVisit}
			select={select}
			isLoading={isLoading}
			error={error}
		/>
	);
};
