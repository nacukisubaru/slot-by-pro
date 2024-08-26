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

	useUpdateHallmapTables({
		game,
		order,
		mode,
	});

	const createGame = useCallback(
		(stage: Stage, tables: HallmapTable[]) => {
			console.log('create game');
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

			if (mode === 'select') {
				game.resources.map(resource => {
					if (!orderResources.includes(resource.id)) {
						resource.setActive(false);
					}
				});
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
		],
	);

	useEffect(() => {
		if (tables.length && stage && !isInitHallmap) {
			createGame(stage, tables);
		}
	}, [tables, stage, isInitHallmap, createGame]);

	return { game, createGame };
};
