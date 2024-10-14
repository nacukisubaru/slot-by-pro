import { useAppSelector } from 'shared/lib/store';
import { selectIsTimeslotUtc } from '../../model/selectors';
import { formatISODate } from 'shared/lib/datepicker';
import { TDay } from 'shared/types';

export const useTimeslotZone = () => {
	const isTimeslotUtc = useAppSelector(selectIsTimeslotUtc);

	const formatISODateBySlotZone = (date: TDay) => {
		return formatISODate(date, isTimeslotUtc);
	};

	return { formatISODateBySlotZone };
};
