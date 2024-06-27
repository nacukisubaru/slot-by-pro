import { TSize } from "shared/lib/core"

export export interface HallmapResources {
    resources: Resource[],
    resourceTypes: ResourceType[],
    layoutItems: LayoutItem[]
}

export export interface HallmapTable {
    resourceType: ResourceType,
    resource: Resource,
    config: TConfig
}

export export interface HallmapState extends HallmapResources {
    hallmapTables: HallmapTable[],
    loading: boolean,
    error: object | null
}

export export interface Resource {
    id: number,
    uid: string,
    name: string,
    is_active: boolean,
    notes: string,
    use_by: string,
    resource_type: number,
    place: number
}

export interface ResourceType {
    id: number,
    name: string,
    capacity: number,
    size: TSize,
    form: string
}

export type TConfig = Config | null;

export interface Config {
    x: number,
    y: number
}

export interface LayoutItem {
    id: number,
    config: TConfig,
    layout: number,
    resource: number
}

export type TNext = string | null;

export interface ResourceResponce {
    next: TNext,
    results: Resource[]
}

export interface ResourceTypeResponce {
    next: TNext,
    results: ResourceType[]
}

export interface LayoutItemResponce {
    next: TNext,
    results: LayoutItem[]
}