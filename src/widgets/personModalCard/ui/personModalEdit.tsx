import { PersonForm, resetError, TUpdateOrderType } from 'entities/person';
import { FC } from 'react';
import { useModal } from 'shared/lib/modal';
import { useAppDispatch } from 'shared/lib/store';
import { PenIconButton } from 'shared/ui/buttons/iconButtons/penButton';
import { ModalCard } from 'shared/ui/cards/modalCard';

interface PersonModalEditProps {
	updatePersonBook?: boolean;
	updateOrder?: TUpdateOrderType;
}

export const PersonModalEdit: FC<PersonModalEditProps> = ({
	updatePersonBook,
	updateOrder,
}) => {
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
			<PenIconButton onClick={openEditModal} backgroundMain light />
			<ModalCard
				headerContent={'Отредактируйте данные'}
				styles={{ width: '425px', height: '565px', fontSize: 'medium' }}
				indentsCard={false}
				onClose={onClose}
			>
				<PersonForm
					updatePersonBook={updatePersonBook}
					updateOrder={updateOrder}
				/>
			</ModalCard>
		</>
	);
};
