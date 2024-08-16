interface FetchResponse {
    payload: Payload
}

interface Payload {
    results: unknown[];
    next?: string;
}

interface DataItem {
    id: number;
    name: string;
}

interface Filters {
    page: number;
    [key: string]: any;
}

interface PaginationHook<T> {
    data: T[];
    isLoading: boolean;
    error: Error | null;
    updateFilters: (newFilters: Partial<Filters>) => void;
    fetchDataWithDispatch: () => void;
}