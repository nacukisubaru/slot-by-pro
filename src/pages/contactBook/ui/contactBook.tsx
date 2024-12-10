import { getPersons, PersonBookProvider } from 'entities/person';
import { PaginationFilterProvider } from 'shared/ui/pagination';
import { DashboardContainer } from 'widgets/dashboardContainer';
import { PersonFilterPanel } from 'widgets/personFilterPanel';
import { PersonList } from './personList';
import { Booking } from 'widgets/booking';
import { OrderInfoProvider } from 'entities/orders';

export const ContactBook = () => {
	return (
		<PaginationFilterProvider fetchData={getPersons}>
			<DashboardContainer>
				<OrderInfoProvider>
					<PersonBookProvider>
						<Booking
							resetPersonAfterClose={false}
							usePersonBookProvider={false}
						/>
						<PersonFilterPanel />
						<PersonList />
					</PersonBookProvider>
				</OrderInfoProvider>
			</DashboardContainer>
		</PaginationFilterProvider>
	);
};
