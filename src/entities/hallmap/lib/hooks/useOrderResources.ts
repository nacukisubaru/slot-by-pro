import { Order } from "entities/orders";
import { Game, Table } from "shared/lib/core";

export const useOrderResources = (order: Order | null | undefined) => {

    const getResourcesIdsFormOrder = () => {
        if (order && order.appointment && order.appointment.resources) {
            const resources = order.appointment.resources.map(resource => resource.id);
            return resources;
        }

        return [];
    }

    const setResourcesByOrder = (game: Game) => {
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
    }

    return {
        setResourcesByOrder,
        getResourcesIdsFormOrder
    }
}