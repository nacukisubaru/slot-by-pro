import { addDays } from 'date-fns';
import {
	clearLoadedTable,
	getOrdersByTable,
	selectLoadedTable,
	setLoadedTable,
} from 'entities/orders';
import { setSelectedGuestsTab } from 'entities/toolbar/guests';
import { useCallback, useEffect } from 'react';
import { Table } from 'shared/lib/core';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';

export const useTableOrders = () => {
	const dispatch = useAppDispatch();
	const loadedTable = useAppSelector(selectLoadedTable);

	const fetchTableOrders = useCallback(
		(table: Table) => {
			const currentDate = new Date();

			dispatch(setSelectedGuestsTab({ selectedTab: 'Ожидание' }));

			dispatch(
				getOrdersByTable({
					appointment__resources: [table.id?.toString()],
					dt_start__gte: currentDate.toISOString(),
					dt_end__lte: addDays(currentDate, 1).toISOString(),
				}),
			);

			dispatch(setLoadedTable({ tableName: table.name }));
		},
		[dispatch],
	);

	const clearTableOrders = useCallback(() => {
		dispatch(clearLoadedTable());
	}, [dispatch]);

	useEffect(() => {
		return clearTableOrders;
		//eslint-disable-next-line
	}, []);

	return { fetchTableOrders, clearTableOrders, loadedTable };
};
