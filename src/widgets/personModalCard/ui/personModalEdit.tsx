import { PersonForm } from 'entities/person';
import { useModal } from 'shared/lib/modal';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { ModalCard } from 'shared/ui/cards/modalCard';

export const PersonModalEdit = () => {
	const { openModal } = useModal();

	const openEditModal = () => {
		openModal();
	};

	return (
		<>
			<PenIconButton onClick={openEditModal} backgroundMain={true} />
			<ModalCard
				headerContent={'Отредактируйте данные'}
				styles={{ width: '326px', height: '565px', fontSize: 'medium' }}
				indentsCard={false}
			>
				<PersonForm />
			</ModalCard>
		</>
	);
};
