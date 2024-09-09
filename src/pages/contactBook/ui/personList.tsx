import { PersonTableList } from 'features/personTableList';
import { Margin } from './styles';
import { PersonModalCard } from 'widgets/personModalCard';
import { ModalProvider } from 'shared/ui/modal';

export const PersonList = () => {
	return (
		<Margin>
			<ModalProvider>
				<PersonTableList />
				<PersonModalCard />
			</ModalProvider>
		</Margin>
	);
};
