import { FC } from 'react';
import { GuestsTabProps } from 'entities/toolbar/guests/ui/types/components';
import { selectOrdersByVisit } from 'entities/orders';
import { useAppSelector } from 'shared/lib/store';
import { GuestsCardsList } from 'entities/toolbar/guests';

export const GuestsVisited: FC<GuestsTabProps> = ({
	select,
	isLoading,
	error,
}) => {
	const ordersByVisit = useAppSelector(selectOrdersByVisit);

	return (
		<GuestsCardsList
			orders={ordersByVisit}
			select={select}
			isLoading={isLoading}
			error={error}
		/>
	);
};
