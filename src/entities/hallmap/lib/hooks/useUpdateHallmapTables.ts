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
import { selectOrderVisit } from 'entities/orders';

export const useUpdateHallmapTables = ({
	game,
	order,
	mode,
}: UpdateHallmapTablesProps) => {
	const resourcesState = useAppSelector(selectResourcesState);
	const resourcesFree = useAppSelector(selecResourcesFree);
	const orderVisit = useAppSelector(selectOrderVisit);

	const { getResourcesIdsFormOrder } = useOrderResources(order);

	const updateTableStatus = (
		game: Game,
		resources: (ResourcesState | ResourcesFree)[],
	) => {
		resources.forEach(resource => {
			const table: Table = game.resourcesMapByName.get(resource.name);
			if (table) {
				if (isResourceState(resource)) {
					const guestName = resource.order?.person?.name;
					const booked = resource.order?.participants_count;
					
					table.setActive(resource.is_active);
					table.setStatus(resource.state);

					if (booked) {
						table.setBooked?.(booked);
					}

					if (guestName) {
						table.setGuestName(guestName);
					}

					table.setDiagram(resource.state, 0.5);
				}
				else {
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
		if (mode === 'select' && resourcesFree.length && game && !orderVisit) {
			const orderResources = getResourcesIdsFormOrder();
			game.resources.forEach(resource => {
				if (!orderResources.includes(resource.id)) {
					resource.setActive(false);
				}
			});

			updateTableStatus(game, resourcesFree);
		}
	}, [resourcesFree, game, mode, orderVisit, getResourcesIdsFormOrder]);
};
