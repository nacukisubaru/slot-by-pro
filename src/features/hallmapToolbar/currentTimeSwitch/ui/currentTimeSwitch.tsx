import { FC } from 'react';
import { TimeButton } from 'shared/ui/buttons/iconButtons/timeButton/TimeButton';
import { TSwitchTimeFunction } from '../lib/types';
import { useCurrentTime } from '../lib/hooks/useCurrentTime';
import { useAppSelector } from 'shared/lib/store';
import { selectSelectedDate, selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { isToday } from 'date-fns';

interface CurrentTimeSwitchProps {
	switchTime: TSwitchTimeFunction;
}

export const CurrentTimeSwitch: FC<CurrentTimeSwitchProps> = ({
	switchTime,
}) => {
	const { setCurrentTime, currentTimeText } = useCurrentTime(switchTime);
	const selectedTimeSlot = useAppSelector(selectSelectedTimeslot);
	const selectedDate = useAppSelector(selectSelectedDate);

	return (
		<div data-testid="current-time-switch">
			<TimeButton text={currentTimeText} selected={selectedTimeSlot?.time === currentTimeText && isToday(selectedDate)} onClick={setCurrentTime} />
		</div>
	);
};
