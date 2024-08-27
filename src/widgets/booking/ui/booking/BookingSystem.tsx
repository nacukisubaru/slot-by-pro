import { FlexContainer } from './styles';
import { BookingPanel } from './bookingPanel';
import { ResourcesPanel } from 'features/booking/resourcesPanel';
import { getPersons, PersonBook, usePerson } from 'entities/person';
import { PaginationFilterProvider } from 'shared/ui/pagination';
import { HallmapManager } from 'features/hallmapManager';

export const BookingSystem = () => {
	const { isOpenPersonBook } = usePerson();
	return (
		<PaginationFilterProvider fetchData={getPersons}>
			<PersonBook />
			<FlexContainer $show={!isOpenPersonBook}>
				<ResourcesPanel />
				<HallmapManager
					hallmapId="hallmap-modal"
					hallmapContainerId="hallmap-modal-container"
					mode="select"
					sendRequestToGetResources={false}
				/>
			</FlexContainer>
			<BookingPanel />
		</PaginationFilterProvider>
	);
};
