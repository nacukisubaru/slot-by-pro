import { FlexContainer } from './styles';
import { BookingPanel } from './bookingPanel';
import { ResourcesPanel } from 'features/booking/resourcesPanel';
import { getPersonsBookList, PersonBook, usePerson } from 'entities/person';
import { PaginationFilterProvider } from 'shared/ui/pagination';
import { HallmapManager } from 'features/hallmapManager';
import { useLocation } from 'react-router-dom';
import { FC } from 'react';
import { BookingProps } from '../types';

export const BookingSystem: FC<BookingProps> = props => {
	const { isOpenPersonBook } = usePerson();
	const { pathname } = useLocation();

	return (
		<PaginationFilterProvider fetchData={getPersonsBookList}>
			<PersonBook />
			<FlexContainer $show={!isOpenPersonBook}>
				<ResourcesPanel />
				<HallmapManager
					hallmapId="hallmap-modal"
					hallmapContainerId="hallmap-modal-container"
					mode="select"
					sendRequestToGetResources={pathname !== '/'}
				/>
			</FlexContainer>
			<BookingPanel {...props} />
		</PaginationFilterProvider>
	);
};
