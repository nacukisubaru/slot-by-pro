import { Filters, usePaginationFilter } from 'shared/lib/pagination';

import { TagCard } from 'shared/ui/cards/tagCard';
import { useAppSelector } from 'shared/lib/store';

import { selectPersonTagsNames } from 'entities/tags';
import { PaginationHook, TNameMapValue } from 'shared/lib/pagination';

export const PersonFilterTags = () => {
	const filters = usePaginationFilter()?.filters as Filters;
	const { resetFilters, processFilters } = usePaginationFilter() as PaginationHook;
	const tagsNames = useAppSelector(selectPersonTagsNames);

	const nameMap = new Map<string, TNameMapValue>([
		[
			'tags',
			{ name: 'Теги', namesMap: tagsNames },
		],
	]);

	const resetFilter = (filterIds: any[]) => () => {
		filterIds.forEach(filterId => {
			delete filters[filterId as keyof Filters];
		});

		resetFilters({ newFilters: filters, withRequest: true });
	};

	return processFilters(filters, nameMap).map(filter => {
		return (
			<TagCard
				key={filter.name}
				name={filter.name}
				outputCloseButtonVariant={'white'}
				variant={'main'}
				onClick={resetFilter(filter.id)}
			/>
		);
	});
};
