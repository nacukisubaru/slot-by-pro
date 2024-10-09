import { addDays } from 'date-fns';
import {
	clearOrderByTable,
	getOrdersByTable,
	setSelectedTable,
} from 'entities/orders';
import { setSelectedGuestsTab } from 'entities/toolbar/guests';
import { useCallback } from 'react';
import { Table } from 'shared/lib/core';
import { useAppDispatch } from 'shared/lib/store';

export const useTableOrders = () => {
	const dispatch = useAppDispatch();

	const fetchTableOrders = useCallback(
		(table: Table) => {
			const currentDate = new Date();

			dispatch(setSelectedGuestsTab({ selectedTab: 'Ожидание' }));
			dispatch(setSelectedTable({ tableName: table.name }));

			dispatch(
				getOrdersByTable({
					appointment__resources: [table.id?.toString()],
					dt_start__gte: currentDate.toISOString(),
					dt_end__lte: addDays(currentDate, 1).toISOString(),
				}),
			);
		},
		[dispatch],
	);

	const selectTable = useCallback(
		(tableName: string) => {
			dispatch(setSelectedTable({ tableName }));
		},
		[dispatch],
	);

	const clearTableOrders = useCallback(() => {
		dispatch(clearOrderByTable());
	}, [dispatch]);

	return { fetchTableOrders, selectTable, clearTableOrders };
};
