import {
	resetPersonDetail,
	selectPerson,
	selectPersonError,
	selectPersonLoader,
} from 'entities/person';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ModalCard } from 'shared/ui/cards/modalCard';
import { PersonModalHeader } from './personModalHeader';
import { FC, useEffect } from 'react';
import { getOrdersByPerson } from 'entities/orders';
import { useModal } from 'shared/lib/modal';
import { withPreloader } from 'shared/ui/spinner';
import { PersonModalCardContent } from './personModalCardContent';

interface PersonModalCardProps {
	toBook: () => void;
}
const PersonModalContent = withPreloader(PersonModalCardContent);

export const PersonModalCard: FC<PersonModalCardProps> = ({ toBook }) => {
	const person = useAppSelector(selectPerson);
	const isLoading = useAppSelector(selectPersonLoader);
	const personError = useAppSelector(selectPersonError);

	const dispatch = useAppDispatch();
	const { closeModal } = useModal();

	useEffect(() => {
		if (person) {
			dispatch(getOrdersByPerson({ personId: person.id }));
		}
	}, [person, dispatch]);

	const book = () => {
		closeModal();
		toBook();
	};

	const onCloseModal = () => {
		closeModal();
		dispatch(resetPersonDetail());
	};

	return (
		<ModalCard
			headerContent={<PersonModalHeader person={person} />}
			styles={{ width: '828px' }}
			indentsCard={false}
			onClose={onCloseModal}
		>
			<PersonModalContent
				isLoading={isLoading}
				person={person}
				book={book}
				onCloseModal={onCloseModal}
				error={personError}
			/>
		</ModalCard>
	);
};
