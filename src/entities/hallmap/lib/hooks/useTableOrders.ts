import { addDays } from 'date-fns';
import {
	clearLoadedTable,
	getOrdersByTable,
	selectLoadedTable,
	setLoadedTable,
} from 'entities/orders';
import { setSelectedGuestsTab } from 'entities/toolbar/guests';
import { useCallback, useEffect, useState } from 'react';
import { Table } from 'shared/lib/core';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';

export const useTableOrders = () => {
	const dispatch = useAppDispatch();
	const loadedTable = useAppSelector(selectLoadedTable);
	const [tableId, setTableId] = useState('');

	const loadTables = useCallback(
		(tableId: string) => {
			const currentDate = new Date();

			dispatch(
				getOrdersByTable({
					appointment__resources: [tableId],
					dt_end__gte: currentDate.toISOString(),
					dt_end__lte: addDays(currentDate, 1).toISOString(),
				}),
			);
		},
		[dispatch],
	);

	const fetchTableOrders = useCallback(
		(table: Table) => {
			setTableId(table.id?.toString());
			dispatch(setSelectedGuestsTab({ selectedTab: 'Ожидание' }));

			loadTables(table.id?.toString());

			dispatch(setLoadedTable({ tableName: table.name }));
		},
		[dispatch, loadTables],
	);

	const clearTableOrders = useCallback(() => {
		dispatch(clearLoadedTable());
		setTableId('');
	}, [dispatch]);

	useEffect(() => {
		if (!loadedTable) {
			setTableId('');
		}
	}, [loadedTable]);

	useEffect(() => {
		if (!tableId) {
			return;
		}

		const intervalId = setInterval(() => {
			loadTables(tableId);
		}, 30_000);

		return () => clearInterval(intervalId);
	}, [tableId, loadTables]);

	useEffect(() => {
		return clearTableOrders;
		//eslint-disable-next-line
	}, []);

	return { fetchTableOrders, clearTableOrders, loadedTable };
};
