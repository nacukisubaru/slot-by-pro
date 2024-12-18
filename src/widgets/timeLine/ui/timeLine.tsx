import { TimeslotsTool } from 'features/hallmapToolbar';
import { SlotsContainer } from './styles';
import { Flex } from 'shared/ui/flex';
import React, { useRef } from 'react';
import { DatePicker } from 'features/hallmapToolbar/datePicker';
import { SelectDayFunction } from 'features/hallmapToolbar/datePicker';
import { CurrentTimeSwitch } from 'features/hallmapToolbar/currentTimeSwitch';
import { useAppSelector } from 'shared/lib/store';
import { selectSelectedDate } from 'entities/toolbar/timeslots';

export const TimeLine = React.memo(() => {
	const selectDayRef = useRef<SelectDayFunction>(() => { });
	const selectedDate = useAppSelector(selectSelectedDate);
	const changeDay = (date: Date) => {
		selectDayRef.current(date);
	};

	return (
		<SlotsContainer>
			<DatePicker dependency={selectedDate} />
			<Flex $justify="center">
				<CurrentTimeSwitch switchTime={changeDay} />
			</Flex>
			<TimeslotsTool changeDay={changeDay} />
		</SlotsContainer>
	);
}, () => true)
