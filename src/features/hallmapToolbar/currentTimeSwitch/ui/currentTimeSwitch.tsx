import { FC } from 'react';
import { TimeButton } from 'shared/ui/buttons/iconButtons/timeButton/TimeButton';
import { TSwitchTimeFunction } from '../lib/types';
import { useCurrentTime } from '../lib/hooks/useCurrentTime';
import { useAppSelector } from 'shared/lib/store';
import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';

interface CurrentTimeSwitchProps {
	switchTime: TSwitchTimeFunction;
}

export const CurrentTimeSwitch: FC<CurrentTimeSwitchProps> = ({
	switchTime,
}) => {
	const { setCurrentTime, currentTimeText } = useCurrentTime(switchTime);
	const selectedTimeSlot = useAppSelector(selectSelectedTimeslot);

	return (
		<div data-testid="current-time-switch">
			<TimeButton text={currentTimeText} selected={selectedTimeSlot?.time === currentTimeText} onClick={setCurrentTime} />
		</div>
	);
};
