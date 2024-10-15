import { getPersons, PersonBookProvider } from 'entities/person';
import { PaginationFilterProvider } from 'shared/ui/pagination';
import { DashboardContainer } from 'widgets/dashboardContainer';
import { PersonFilterPanel } from 'widgets/personFilterPanel';
import { PersonList } from './personList';
import { Booking } from 'widgets/booking';

export const ContactBook = () => {
	return (
		<PaginationFilterProvider fetchData={getPersons}>
			<DashboardContainer>
				<PersonBookProvider>
					<Booking 
						resetPersonAfterClose={false} 
						usePersonBookProvider={false}
					/>
					<PersonFilterPanel />
					<PersonList />
				</PersonBookProvider>
			</DashboardContainer>
		</PaginationFilterProvider>
	);
};
