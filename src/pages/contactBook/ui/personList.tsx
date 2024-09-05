import { PersonTableList } from 'features/personTableList';
import { Margin } from './styles';
import { PersonModalCard } from 'widgets/personModalCard';
import { ModalProvider } from 'shared/ui/modal';
import { useModal } from 'shared/lib/modal';
import { resetPersonDetail } from 'entities/person';
import { useAppDispatch } from 'shared/lib/store';

export const PersonList = () => {
	const { openModal } = useModal();
	const dispatch = useAppDispatch();

	const toBook = async () => {
		await openModal();
		dispatch(resetPersonDetail());
	};

	return (
		<Margin>
			<ModalProvider>
				<PersonTableList />
				<PersonModalCard toBook={toBook} />
			</ModalProvider>
		</Margin>
	);
};
