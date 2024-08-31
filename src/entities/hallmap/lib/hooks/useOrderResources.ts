import { Order } from 'entities/orders';
import { useCallback } from 'react';
import { Game } from 'shared/lib/core';

export const useOrderResources = (order: Order | null | undefined) => {
	const getResourcesIdsFormOrder = useCallback(() => {
		const resources = order?.appointment?.resources;
		if (resources) {
			const resourcesIds = resources.map(
				resource => resource.id,
			);
			return resourcesIds;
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
