import { FC, useEffect, useState } from 'react';
import { useDatePicker } from 'shared/lib/datepicker';
import { DatePickerInput } from 'shared/ui/datepicker';
import { useGetSlotsByDate } from '../lib/useGetSlotsByDate';
import { useAppDispatch } from 'shared/lib/store';
import { setSelectedDate as setSelectedDateState } from 'entities/toolbar/timeslots/model/timeslotsSlice';
import { TDay } from 'shared/types';

interface DatePickerProps {
	dependency?: Date;
}

export const DatePicker: FC<DatePickerProps> = ({ dependency }) => {
	const { getSlotsByDate } = useGetSlotsByDate();
	const dispatch = useAppDispatch();
	const [selectedDate, setSelectedDate] = useState<TDay>(new Date());

	const {
		isOpenCalendar,
		openCalendar,
		selectDayAndCloseCalendar,
		selectDay,
		nextDay,
		prevDay,
	} = useDatePicker({
		selectedDate,
		setSelectedDate,
		select: (date: Date) => {
			getSlotsByDate(date);
			dispatch(setSelectedDateState(date))
		}
	});

	useEffect(() => {
		setSelectedDate(dependency as Date);
	}, [dependency])

	return (
		<div data-testid="date-picker-input">
			<DatePickerInput
				leftControlClick={prevDay}
				rightControlClick={nextDay}
				dateTextClick={openCalendar}
				onSelect={selectDayAndCloseCalendar}
				onMonthChange={selectDay}
				isOpenCalendar={isOpenCalendar}
				selected={selectedDate}
			/>
		</div>
	);
};
