import { FlexContainer } from './styles';
import { BookingPanel } from './bookingPanel';
import { ResourcesPanel } from 'features/booking/resourcesPanel';
import { PersonBook, usePerson } from 'entities/person';
import { HallmapManager } from 'features/hallmapManager';

export const BookingSystem = () => {
	const { isOpenPersonBook } = usePerson();
	return (
		<>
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
		</>
	);
};
