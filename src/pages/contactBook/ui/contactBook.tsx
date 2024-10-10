import { getPersons } from 'entities/person';
import { PaginationFilterProvider } from 'shared/ui/pagination';
import { DashboardContainer } from 'widgets/dashboardContainer';
import { PersonFilterPanel } from 'widgets/personFilterPanel';
import { PersonList } from './personList';
import { Booking } from 'widgets/booking';

export const ContactBook = () => {
	return (
		<PaginationFilterProvider fetchData={getPersons}>
			<DashboardContainer>
				<Booking resetPersonAfterClose={false} />
				<PersonFilterPanel />
				<PersonList />
			</DashboardContainer>
		</PaginationFilterProvider>
	);
};
