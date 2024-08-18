import { Order } from "entities/orders";
import { useCallback } from "react";
import { Game, Table } from "shared/lib/core";

export const useOrderResources = (order: Order | null | undefined) => {

    const getResourcesIdsFormOrder = useCallback(() => {
        if (order && order.appointment && order.appointment.resources) {
            const resources = order.appointment.resources.map(resource => resource.id);
            return resources;
        }

        return [];
    }, [order]);

    const setResourcesByOrder = useCallback((game: Game) => {
        if (order && order.appointment && order.appointment.resources) {
            const resources = getResourcesIdsFormOrder();
            const tables: Table[] = [];
            game.resources.forEach((resource) => {
                if (resources.includes(resource.id)) {
                    resource.select();
                    tables.push(resource);
                }
            });
        }
    }, [getResourcesIdsFormOrder, order]);

    return {
        setResourcesByOrder,
        getResourcesIdsFormOrder
    }
}