import { usePaginationFilter } from 'shared/lib/pagination';
import { processFilters } from '../helpers/mapping';
import { TagCard } from 'shared/ui/cards/tagCard';
import { useAppSelector } from 'shared/lib/store';
import { selectResourcesNames } from 'entities/hallmap';
import { TNameMapValue } from '../types';
import { Filter, statusesMap } from 'entities/orders';
import { selectPlacesNames } from 'entities/toolbar/places';
import { selectOrderTagsNames } from 'entities/tags';
import { PaginationHook } from 'shared/lib/pagination/hooks/types';

export const OrderFilterTags = () => {
	const filters = usePaginationFilter()?.filters as Filter;
	const { resetFilters } = usePaginationFilter() as PaginationHook;
	const resourcesNames = useAppSelector(selectResourcesNames);
	const placesNames = useAppSelector(selectPlacesNames);
	const tagsNames = useAppSelector(selectOrderTagsNames);

	const nameMap = new Map<string, TNameMapValue>([
		[
			'appointment__resources',
			{ name: 'Столы ', namesMap: resourcesNames },
		],
		['participants_count__gte', { name: 'Гости' }],
		['participants_count__lte', { name: 'Гости' }],
		['tags', { name: 'Теги', namesMap: tagsNames }],
		[
			'status',
			{
				name: 'Статус',
				namesMap: statusesMap,
			},
		],
		['places', { name: 'Зал', namesMap: placesNames }],
		[
			'is_confirmed',
			{
				name: 'Подтверждено',
				namesMap: new Map([
					['true', 'Да'],
					['false', 'Нет'],
				]),
			},
		],
	]);

	const resetFilter = (filterIds: any[]) => () => {
		filterIds.forEach(filterId => {
			delete filters[filterId as keyof Filter];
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
