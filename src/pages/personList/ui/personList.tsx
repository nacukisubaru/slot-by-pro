import { getPersons } from 'entities/person';
import { PersonTableList } from 'features/personTableList';
import { PaginationFilterProvider } from 'shared/ui/pagination';
import { DashboardContainer } from 'widgets/dashboardContainer';
import { PersonFilterPanel } from 'widgets/personFilterPanel';
import { Margin } from './styles';
import { PersonModalCard } from 'widgets/personModalCard';
import { ModalProvider } from 'shared/ui/modal';

export const PersonList = () => {
	return (
		<DashboardContainer>
			<PaginationFilterProvider fetchData={getPersons}>
				<PersonFilterPanel />
				<Margin>
					<ModalProvider>
						<PersonTableList />
						<PersonModalCard />
					</ModalProvider>
				</Margin>
			</PaginationFilterProvider>
		</DashboardContainer>
	);
};
