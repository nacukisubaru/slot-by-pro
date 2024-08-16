import { useState } from "react";
import { useAppDispatch } from "shared/lib/store";
import { getPageFromNext } from "../helpers/pageHelper";
import { UnknownAction } from "@reduxjs/toolkit";

export function usePagination<T>(
	fetchData: (filters: Filters) => UnknownAction
): PaginationHook<T> {
	const dispatch = useAppDispatch();
	const [filters, setFilters] = useState<Filters>({ page: 1 });
	const [data, setData] = useState<T[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [error, setError] = useState<Error | null>(null);

	const fetchDataWithDispatch = async () => {
		setIsLoading(true);
		 try {
			const response: any = await dispatch(fetchData(filters));
			const nextPage = getPageFromNext(response.payload.next ?? '');

			if (nextPage) {
				setFilters((prevFilters) => ({ ...prevFilters, page: nextPage }));
			}

			setError(null);
		} catch (err) {
			setError(err as Error);
		} finally {
			setIsLoading(false);
		}
	}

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