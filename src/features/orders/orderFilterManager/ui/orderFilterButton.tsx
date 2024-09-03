import { Filter } from 'entities/orders';
import { useModal } from 'shared/lib/modal';
import { usePaginationFilter } from 'shared/lib/pagination';
import { FilterIconButton } from 'shared/ui/buttons/iconButtons/filterButton';

export const OrderFilterButton = () => {
	const { openModal } = useModal();
	const filters = usePaginationFilter()?.filters as Filter;

	return (
		<FilterIconButton
			onClick={openModal}
			showActive={Object.keys(filters).length - 3 >= 1 ? true : false}
		/>
	);
};
