import { selectPerson } from 'entities/person';
import { useAppSelector } from 'shared/lib/store';
import { ModalCard } from 'shared/ui/cards/modalCard';
import { PersonModalHeader } from './personModalHeader';

export const PersonModalCard = () => {
	const person = useAppSelector(selectPerson);

	return (
		<ModalCard
			headerContent={<PersonModalHeader person={person} />}
			styles={{ width: '828px', height: '889px' }}
		>
			текст
		</ModalCard>
	);
};
