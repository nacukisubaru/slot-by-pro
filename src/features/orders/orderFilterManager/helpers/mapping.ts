import { Filter } from 'features/orders/orderFilterCard/ui/types';
import { TNameMap } from '../types';

interface ResultObject {
	name: string;
	id: string[];
}

export function processFilters(
	filters: Filter,
	nameMap: TNameMap,
): ResultObject[] {
	const result: ResultObject[] = [];

	if (filters.participants_count__gte && filters.participants_count__lte) {
		const name = `${filters.participants_count__gte}-${filters.participants_count__lte}`;
		const displayName = nameMap.get('participants_count__gte');
		if (displayName) {
			result.push({
				name: `${displayName}: ${name}`,
				id: ['participants_count__gte', 'participants_count__lte'],
			});
		}
		delete filters.participants_count__gte;
		delete filters.participants_count__lte;
	}

	for (const key in filters) {
        const value = filters[key as keyof Filter];
		if (value) {
			const displayName = nameMap.get(key);
			if (!displayName) continue;

			let name = '';

			if (Array.isArray(value)) {
				console.log(displayName.namesMap);
				name =
					value.length > 1
						? `${displayName.name}: ${value.length}`
						: `${displayName.name}: ${
								displayName.namesMap?.get(value[0]) || value[0]
						  }`;
			} else if (value) {
				name = `${displayName.name}: ${
					displayName.namesMap?.get(value) || value
				}`;
			}

			if (name) {
				result.push({
					name,
					id: [key],
				});
			}
		}
	}

	return result;
}
