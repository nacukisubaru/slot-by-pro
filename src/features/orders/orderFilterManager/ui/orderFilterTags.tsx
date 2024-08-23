import { usePaginationFilter } from 'shared/lib/pagination';
import { processFilters } from '../helpers/mapping';
import { TagCard } from 'shared/ui/cards/tagCard';
import { useAppSelector } from 'shared/lib/store';
import { selectResourcesNames } from 'entities/hallmap';
import { TNameMapValue } from '../types';
import { Filter, statusesMap } from 'entities/orders';

export const OrderFilterTags = () => {
	const filters = usePaginationFilter().filters as Filter;
	const { updateFilters } = usePaginationFilter();
	const resourcesNames = useAppSelector(selectResourcesNames);

	const nameMap = new Map<string, TNameMapValue>([
		[
			'appointment__resources',
			{ name: 'Ресурсы', namesMap: resourcesNames },
		],
		['participants_count__gte', { name: 'Количество участников' }],
		['participants_count__lte', { name: 'Количество участников' }],
		['tags', { name: 'Теги' }],
		[
			'status',
			{
				name: 'Статус',
				namesMap: statusesMap,
			},
		],
		['place', { name: 'Место' }],
	]);

	const resetFilter = (filterIds: any[]) => () => {
		filterIds.forEach(filterId => {
			delete filters[filterId as keyof Filter];
		});

		updateFilters(filters);
	};

	return processFilters(filters, nameMap).map(filter => {
		return (
			<TagCard
				name={filter.name}
				outputCloseButtonVariant={'white'}
				variant={'main'}
				onClick={resetFilter(filter.id)}
			/>
		);
	});
};
