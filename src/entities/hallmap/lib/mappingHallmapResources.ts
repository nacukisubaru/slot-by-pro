import { HallmapResources, HallmapTable, LayoutItem } from "../model/types";

export const mapResourcesHallmap = ({
    resources,
    resourceTypes,
    layoutItems
}: HallmapResources) => {
    if ((!resources || !resources.length) ||
        (!resourceTypes || !resourceTypes.length) ||
        (!layoutItems || !layoutItems.length)) {
        return false;
    }
  
    const layoutItemsMap = new Map();
    layoutItems.map(item => {
        layoutItemsMap.set(item.resource, item);
    })

    const resourceTypesMap = new Map();
    resourceTypes.map(type => {
        resourceTypesMap.set(type.id, type);
    })

    const hallmapTables: HallmapTable[] = [];
    resources.map(resource => {
        const layoutItem: LayoutItem = layoutItemsMap.get(resource.id);
        
        let config = layoutItem.config;
        if (config && !config.x && !config.y) {
            config = null;
        }

        const resourceType = resourceTypesMap.get(resource.resource_type);

        const hallmapTable: HallmapTable = {
            resourceType,
            resource,
            config
        };

        hallmapTables.push(hallmapTable);
    })
    
    return hallmapTables;
}