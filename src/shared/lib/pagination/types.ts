export interface ResultObject {
	name: string;
	id: string[];
}

export interface FetchResponse {
	payload: Payload;
}

export interface Payload {
	results: unknown[];
	next?: string;
}

export interface DataItem {
	id: number;
	name: string;
}

export interface Filters {
	page: number;
	[key: string]: unknown;
}

export type TUpdateFiltersFunc = (newFilters: Partial<Filters>) => void;

export type TResetFilterParams = {
	newFilters?: Partial<Filters>;
	withRequest?: boolean;
};

export type TResetFiltersFunc = (params: TResetFilterParams) => void;

export interface PaginationHook {
	isLoading: boolean;
	error: Error | null;
	filters: Filters;
	isLoadingMore: boolean;
	displayFilters: Filters;
	updateFilters: TUpdateFiltersFunc;
	fetchDataWithDispatch: (filtersParam?: Filters) => void;
	loadMore: () => void;
	resetFilters: TResetFiltersFunc;
	processFilters: (filters: Filters, nameMap: TNameMap) => ResultObject[];
}

export type TNameMapValue = { name: string; namesMap?: Map<string, string> };

export type TNameMap = Map<string, TNameMapValue>;
