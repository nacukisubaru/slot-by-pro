import { useModal } from 'shared/lib/modal';
import { FilterIconButton } from 'shared/ui/buttons/iconButtons/filterButton';

export const OrderFilterButton = () => {
	const { openModal } = useModal();
	return <FilterIconButton onClick={openModal} />;
};
