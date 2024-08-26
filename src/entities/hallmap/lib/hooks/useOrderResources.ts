import { Order } from 'entities/orders';
import { useCallback } from 'react';
import { Game } from 'shared/lib/core';

export const useOrderResources = (order: Order | null | undefined) => {
	const getResourcesIdsFormOrder = useCallback(() => {
		if (order?.appointment?.resources) {
			const resources = order.appointment.resources.map(
				resource => resource.id,
			);
			return resources;
		}

		return [];
	}, [order]);

	const setResourcesByOrder = useCallback(
		(game: Game) => {
			const resources = getResourcesIdsFormOrder();
			game.resources.forEach(resource => {
				if (resources.includes(resource.id)) {
					resource.select();
				}
			});
		},
		[getResourcesIdsFormOrder],
	);

	return {
		setResourcesByOrder,
		getResourcesIdsFormOrder,
	};
};
