import {
	deselectTable,
	HallmapTable,
	selectHallmapLoader,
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
	deactiveTablesOnLoadingResources = false,
}: CanvasGameProps) => {
	const dispatch = useAppDispatch();
	const tables = useAppSelector(selectHallmapTables);
	const isLoading = useAppSelector(selectHallmapLoader);

	const [isInitHallmap, setHallmapInit] = useState(false);
	const [game, setGame] = useState<Game | undefined>();

	const { setResourcesByOrder } = useOrderResources(order);

	const { fetchTableOrders, clearTableOrders, loadedTable } =
		useTableOrders();

	useUpdateHallmapTables({
		game,
		order,
		mode,
	});

	useEffect(() => {
		if (!loadedTable && mode === MODES.STATIC) {
			game?.deselect();
		}
	}, [loadedTable, mode, game]);

	const createGame = useCallback(
		(stage: Stage, tables: HallmapTable[]) => {
			setHallmapInit(true);

			const game = new Game({ stage, tables });

			game.setMode(mode);
			game.onSelectTable = (table: Table, selected: boolean) => {
				dispatch(selectTable({ table, earlySelected: selected }));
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
					resource.setActive(false);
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

	useEffect(() => {
		if (game && deactiveTablesOnLoadingResources) {
			if (isLoading) {
				game?.resources.map(resource => {
					resource.setActive(false);
				});
			}
		}
	}, [isLoading, game, deactiveTablesOnLoadingResources]);

	return { game, createGame };
};
