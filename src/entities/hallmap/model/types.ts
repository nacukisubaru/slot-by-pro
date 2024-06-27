interface HallmapResources {
    resources: Resource[],
    resourceTypes: ResourceType[],
    layoutItems: LayoutItem[]
}

interface HallmapTable {
    resourceType: ResourceType,
    resource: Resource,
    config: TConfig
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

type TConfig = Config | string | object;

interface Config {
    x: number,
    y: number
}

interface LayoutItem {
    id: number,
    config: TConfig,
    layout: number,
    resource: number
}

interface ResourceResponce {
    results: Resource[]
}

interface ResourceTypeResponce {
    results: ResourceType[]
}

interface LayoutItemResponce {
    results: LayoutItem[]
}