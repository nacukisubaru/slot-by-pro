import { useCallback, useState } from "react";
import { useAppDispatch } from "shared/lib/store";
import { getPageFromNext } from "../helpers/pageHelper";

export function usePagination<T>(
	fetchData: (filters: Filters) => Promise<FetchResponse>
): PaginationHook<T> {
	const dispatch = useAppDispatch();
	const [filters, setFilters] = useState<Filters>({ page: 1 });
	const [data, setData] = useState<T[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [error, setError] = useState<Error | null>(null);

	const fetchDataWithDispatch = async () => {

		setIsLoading(true);
		// try {
			const response: FetchResponse = await dispatch(fetchData(filters));
			console.log({response})
			setData((prevData) => [...prevData, ...response.payload.results]);

			const nextPage = getPageFromNext(response.payload.next ?? '');
			console.log({nextPage})
			if (nextPage) {
				setFilters((prevFilters) => ({ ...prevFilters, page: nextPage }));
			}

		// 	setError(null);
		// } catch (err) {
		// 	console.log({err});
		// 	setError(err as Error);
		// } finally {
		// 	setIsLoading(false);
		// }
	}
	// useEffect(() => {
	// 	fetchDataWithDispatch();
	// }, [fetchDataWithDispatch]);

	const updateFilters = (newFilters: Partial<Filters>) => {
		setFilters((prevFilters) => ({ ...prevFilters, ...newFilters, page: 1 }));
		setData([]);
	};

	return {
		data,
		isLoading,
		error,
		updateFilters,
		fetchDataWithDispatch
	};
}