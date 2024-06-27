interface HallmapResources {
    resources: Resource[],
    resourceTypes: ResourceType[],
    layoutItems: LayoutItem[]
}

interface HallmapTable {
    resourceType: ResourceType,
    resource: Resource,
    config: {x: number, y: number}
}

interface HallmapState extends HallmapResources {
    hallmapTables: HallmapTable[],
    loading: boolean,
    error: object | null
}

interface Resource {
    id: number,
    uid: string,
    name: string,
    is_active: boolean,
    notes: string,
    use_by: string,
    resource_type: number,
    place: number
}

interface ResourceType {
    id: number,
    name: string,
    capacity: number,
    size: string,
    form: string
}


interface LayoutItem {
    id: number,
    config: {
        x: number,
        y: number
    },
    layout: number,
    resource: number
}