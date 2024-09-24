import { PersonForm, resetError } from 'entities/person';
import { useModal } from 'shared/lib/modal';
import { useAppDispatch } from 'shared/lib/store';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { ModalCard } from 'shared/ui/cards/modalCard';

export const PersonModalEdit = () => {
	const { openModal } = useModal();
	const dispatch = useAppDispatch();

	const openEditModal = () => {
		openModal();
	};

	const onClose = () => {
		dispatch(resetError());
	};

	return (
		<>
			<PenIconButton onClick={openEditModal} backgroundMain={true} />
			<ModalCard
				headerContent={'Отредактируйте данные'}
				styles={{ width: '326px', height: '565px', fontSize: 'medium' }}
				indentsCard={false}
				onClose={onClose}
			>
				<PersonForm />
			</ModalCard>
		</>
	);
};
