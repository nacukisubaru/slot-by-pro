import { Filters } from 'shared/lib/pagination';

export interface BookingProps {
	fetchDataAfterBooking?: (filtersParam?: Filters) => void;
	resetPersonAfterClose?: boolean;
	toProhibitClose: (isClose?: boolean) => void;
}
