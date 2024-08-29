import { useContext } from 'react';
import { PaginationFilterContext } from '../helpers/context';

export const usePaginationFilter = () => {
	const context = useContext(PaginationFilterContext);
	if (!context) {
		throw new Error(
			'usePaginationFilter must be used within an PaginationFilterProvider',
		);
	}
	return context;
};
