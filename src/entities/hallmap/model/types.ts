import { Order } from 'entities/orders';
import { CustomError } from 'shared/api';
import { Table, TSize } from 'shared/lib/core';
import { TNext } from 'shared/types';

export type TMode = 'static' | 'select' | 'editor';

export interface HallmapResources {
	resources: Resource[];
	resourceTypes: ResourceType[];
	layoutItems: LayoutItem[];
}

export interface HallmapTable {
	resourceType: ResourceType;
	resource: Resource;
	config: TConfig;
	layout: LayoutItem;
}

export interface HallmapState extends HallmapResources {
	hallmapTables: HallmapTable[];
	resourcesState: ResourcesState[];
	resourcesFree: ResourcesFree[];
	resources: Resource[];
	selectedTables: Table[];
	tableUsedBefore: boolean;
	conflictedTables: string[];
	isConflict: boolean;
	loading: boolean;
	error: CustomError | null;
	firstClicked: boolean;
}

export interface Resource {
	id: number;
	uid: string;
	name: string;
	is_active: boolean;
	notes: string;
	use_by: string;
	resource_type: number;
	place: number;
}

export interface ResourceType {
	id: number;
	name: string;
	capacity: number;
	size: TSize;
	form: string;
	rotation?: 'recth' | 'rectv'
}

export type TConfig = Config | null;

export interface Config {
	x: number;
	y: number;
	rotation?: number;
}

export interface LayoutItem {
	id: number;
	config: TConfig;
	layout: number;
	resource: number;
}

export interface ResourceResponce {
	next: TNext;
	results: Resource[];
}

export interface ResourceTypeResponce {
	next: TNext;
	results: ResourceType[];
}

export interface LayoutItemResponce {
	next: TNext;
	results: LayoutItem[];
}

export type TResourceState =
	| 'free'
	| 'delay'
	| 'busy'
	| 'waiting'
	| 'exceeding'
	| 'ending';

export interface ResourcesState {
	id: number;
	name: string;
	is_active: boolean;
	state: TResourceState;
	order: Order;
}

export interface ResourcesStateParams {
	dt_requested: string;
}

export interface ResourcesFree {
	id: number;
	name: string;
	gap_start: string;
	gap_end: string;
	gap_min_duration: number;
	nearest: string;
	incomplete: string;
}

export interface ResourcesFreeParams {
	dt_requested_start: string;
	duration: number;
	exclude_appointment?: number;
}

export interface UpdateLayoutParams {
	id: number;
	config: TConfig;
}
