import {
	deselectTable,
	HallmapTable,
	selectHallmapTables,
	selectTable,
	setConflitedTable,
	setConflitResolvedTable,
} from 'entities/hallmap';
import { Stage } from 'konva/lib/Stage';
import { useCallback, useEffect, useState } from 'react';
import { Game, Table } from 'shared/lib/core';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { useOrderResources } from './useOrderResources';
import { CanvasGameProps } from '../types';

import { useUpdateHallmapTables } from './useUpdateHallmapTables';
import { MODES } from 'shared/lib/core/constants';
import { useTableOrders } from './useTableOrders';

export const useCanvasGame = ({
	setHallmap,
	mode = 'static',
	order,
	stage,
}: CanvasGameProps) => {
	const dispatch = useAppDispatch();
	const tables = useAppSelector(selectHallmapTables);

	const [isInitHallmap, setHallmapInit] = useState(false);
	const [game, setGame] = useState<Game | undefined>();

	const { setResourcesByOrder, getResourcesIdsFormOrder } =
		useOrderResources(order);

	const { fetchTableOrders, clearTableOrders, loadedTable } =
		useTableOrders();

	useUpdateHallmapTables({
		game,
		order,
		mode,
	});

	useEffect(() => {
		console.log('loadedTableloadedTable', loadedTable);
		if (!loadedTable) {
			game?.deselect();
		}
	}, [loadedTable]);

	const createGame = useCallback(
		(stage: Stage, tables: HallmapTable[]) => {
			setHallmapInit(true);

			const game = new Game({ stage, tables });
			const orderResources = getResourcesIdsFormOrder();

			game.setMode(mode);

			game.onSelectTable = (table: Table) => {
				dispatch(selectTable({ table }));
			};

			game.onDeselectTable = (table: Table) => {
				dispatch(deselectTable({ table }));
			};

			game.onConflictTable = (table: Table, resolved: boolean) => {
				if (resolved) {
					dispatch(setConflitResolvedTable({ table }));
				} else {
					dispatch(setConflitedTable({ table }));
				}
			};

			setResourcesByOrder(game);

			if (mode === MODES.SELECT) {
				game.resources.map(resource => {
					if (!orderResources.includes(resource.id)) {
						resource.setActive(false);
					}
				});
			}

			if (mode === MODES.STATIC) {
				stage.on('click', event => {
					if (event.target instanceof Stage) {
						clearTableOrders();
					}
				});

				game.onClickTable = (table: Table) => {
					if (table.isSelected) {
						clearTableOrders();

						return;
					}

					game?.deselect();
					clearTableOrders();
					table.select();
					fetchTableOrders(table);
				};
			}

			setHallmap(game);
			setGame(game);
		},
		[
			mode,
			setHallmap,
			dispatch,
			getResourcesIdsFormOrder,
			setResourcesByOrder,
			fetchTableOrders,
			clearTableOrders,
		],
	);

	useEffect(() => {
		if (tables.length && stage && !isInitHallmap) {
			createGame(stage, tables);
		}
	}, [tables, stage, isInitHallmap, createGame]);

	return { game, createGame };
};
