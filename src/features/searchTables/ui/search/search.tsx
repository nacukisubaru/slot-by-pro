import { ChangeEvent } from 'react';
import { useDebounceCallback } from 'shared/lib/debounce';
import { PaginationHook, usePaginationFilter } from 'shared/lib/pagination';
import { InputSearch } from 'shared/ui/inputSearch';

export const Search = () => {
	const { fetchDataWithDispatch, filters } = usePaginationFilter() as PaginationHook;
	const debounceSearch = useDebounceCallback((search) => {
		const paramsObj = {...filters, search, page: 1};
		fetchDataWithDispatch(paramsObj);
	}, 300);

	const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
		const value = event.target.value;
		debounceSearch(value);
	}

	return (
		<>
			<InputSearch onChange={handleSearch} />
		</>
	);
};
