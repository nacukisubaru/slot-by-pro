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
import { selectOrderVisit, Status } from 'entities/orders';
import { getDiffBetweenDates } from 'shared/lib/time';

export const useUpdateHallmapTables = ({
	game,
	order,
	mode,
}: UpdateHallmapTablesProps) => {
	const resourcesState = useAppSelector(selectResourcesState);
	const resourcesFree = useAppSelector(selecResourcesFree);
	const orderVisit = useAppSelector(selectOrderVisit);

	const { getResourcesIdsFormOrder } = useOrderResources(order);

	const resetTableState = (orderStatus: Status, table: Table) => {
		if (orderStatus === "visit_ended" || orderStatus === "canceled") {
			table.setStatus('free');
			table.setBooked(0);
			table.setGuestName('');
			table.setDiagram('free', 0);
			return true;
		}

		return false;
	}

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
					const start = resource.order?.dt_start;
					const duration = resource.order?.duration;
					let state = resource.state;
					const orderStatus = resource.order?.status;

					if (resetTableState(orderStatus, table)) {
						return;
					}
		
					table.setActive(resource.is_active);
					if (state !== "exceeding") {
						table.setStatus(state);
					}

					if (booked) {
						table.setBooked?.(booked);
					}

					if (guestName) {
						table.setGuestName(guestName);
					}
					
					if (start && duration) {
						if (state === "waiting") {
							state = "free";
						}
						
						const currentDate = new Date();
						const dateStart = new Date(start);

						if (currentDate.getTime() >= dateStart.getTime()) {
							const differenceObj = getDiffBetweenDates(currentDate, dateStart);
							if (differenceObj && differenceObj.minutes) {
								const progress = differenceObj.minutes / duration;
								table.setDiagram(state, progress);
							}
						}
					}
				} else {
					table.setActive(true);
			 	}
			}
		});
	};

	useEffect(() => {
		if (game && mode === 'static') {
			updateTableStatus(game, resourcesState);
		}
	}, [resourcesState, game, mode]);

	useEffect(() => {
		if (mode === 'select' && resourcesFree.length && game && !orderVisit) {
			const orderResources = getResourcesIdsFormOrder();
			game.resources.forEach(resource => {
				if (orderResources.includes(resource.id)) {
					resource.setActive(true);
				}
			});

			updateTableStatus(game, resourcesFree);
		}
	}, [resourcesFree, game, mode, orderVisit, getResourcesIdsFormOrder]);
};
