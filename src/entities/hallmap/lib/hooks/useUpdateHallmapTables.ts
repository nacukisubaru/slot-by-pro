import { ResourcesFree, ResourcesState } from 'entities/hallmap/model/types';
import { useEffect } from 'react';
import { Game, Table } from 'shared/lib/core';
import { isResourceState } from '../helpers/resources/isResourceState';
import { useAppSelector } from 'shared/lib/store';
import {
	selecResourcesFree,
	selectResourcesState,
} from 'entities/hallmap/model/selectors';
import { useOrderResources } from './useOrderResources';
import { UpdateHallmapTablesProps } from '../types';

export const useUpdateHallmapTables = ({
	game,
	order,
	mode,
}: UpdateHallmapTablesProps) => {
	const resourcesState = useAppSelector(selectResourcesState);
	const resourcesFree = useAppSelector(selecResourcesFree);

	const { getResourcesIdsFormOrder } = useOrderResources(order);

	const updateTableStatus = (
		game: Game,
		resources: (ResourcesState | ResourcesFree)[],
	) => {
		resources.forEach(resource => {
			const table: Table = game.resourcesMapByName.get(resource.name);
			if (table) {
				if (isResourceState(resource)) {
					if (resource.booked !== undefined) {
						table.setBooked?.(resource.booked);
					}
					table.setActive(resource.is_active);
					table.setStatus(resource.state);
				} else {
					table.setActive(true);
				}
			}
		});
	};

	useEffect(() => {
		if (game) {
			updateTableStatus(game, resourcesState);
		}
	}, [resourcesState, game]);

	useEffect(() => {
		if (mode === 'select' && resourcesFree.length && game) {
			const orderResources = getResourcesIdsFormOrder();
			game.resources.forEach(resource => {
				if (!orderResources.includes(resource.id)) {
					resource.setActive(false);
				}
			});

			updateTableStatus(game, resourcesFree);
		}
	}, [resourcesFree, game, mode, getResourcesIdsFormOrder]);
};
