import {
	ResourcesFree,
	ResourcesState,
	TResourceState,
} from 'entities/hallmap/model/types';
import { useCallback, useEffect } from 'react';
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

	const resetTableState = (table: Table) => {
		table.setStatus('free');
		table.setBooked(0);
		table.setGuestName('');
		table.setDiagram('free', 0);
	};

	const updateTableDiagrams = (
		table: Table,
		state: TResourceState,
		start: string,
		duration: number,
	) => {
		const currentDate = new Date();
		const dateStart = new Date(start);

		if (currentDate.getTime() >= dateStart.getTime()) {
			const differenceObj = getDiffBetweenDates(currentDate, dateStart);
			if (differenceObj && differenceObj.minutes) {
				let progress = differenceObj.minutes / duration;
				if (progress > 1) {
					progress = 1;
				} else if (progress < 0) {
					progress = 0;
				}

				table.setDiagram(state, progress);
			}
		}
	};

	const updateResourceState = useCallback(
		(resource: ResourcesState, table: Table) => {
			const guestName = resource.order?.person?.name;
			const booked = resource.order?.participants_count;
			const start = resource.order?.dt_start;
			const duration = resource.order?.duration;
			let state = resource.state;
			const orderStatus = resource.order?.status;
			table.setOrder(resource.order);

			resetTableState(table);

			if (orderStatus !== 'visit_ended' && orderStatus !== 'cancelled') {
				table.setActive(resource.is_active);
				if (state !== 'exceeding') {
					table.setStatus(state);
				}

				if (booked) {
					table.setBooked?.(booked);
				}

				if (guestName) {
					table.setGuestName(guestName);
				}

				if (start && duration) {
					if (state === 'waiting' || state === 'ending') {
						state = 'free';
					}

					updateTableDiagrams(table, state, start, duration);
				}
			}
		},
		[],
	);

	const updateTableStatus = useCallback(
		(game: Game, resources: (ResourcesState | ResourcesFree)[]) => {
			resources.forEach(resource => {
				const table: Table = game.resourcesMapByName.get(resource.name);
				if (table) {
					if (isResourceState(resource)) {
						updateResourceState(resource, table);
					} else {
						table.setActive(true);
					}
				}
			});
		},
		[updateResourceState],
	);

	useEffect(() => {
		if (game && mode === 'static') {
			updateTableStatus(game, resourcesState);
		}
	}, [resourcesState, game, mode, updateTableStatus]);

	useEffect(() => {
		if (mode === 'select' && resourcesFree.length && game && !orderVisit) {
			const orderResources = getResourcesIdsFormOrder();
			game.resources.forEach(resource => {
				if (orderResources.includes(resource.id)) {
					resource.setActive(true);
				} else {
					resource.setActive(false);
				}
			});

			updateTableStatus(game, resourcesFree);
		}
	}, [
		resourcesFree,
		game,
		mode,
		orderVisit,
		getResourcesIdsFormOrder,
		updateTableStatus,
	]);
};
