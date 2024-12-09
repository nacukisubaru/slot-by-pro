import { FC, MutableRefObject, useEffect } from 'react';
import { useDatePicker } from 'shared/lib/datepicker';
import { DatePickerInput } from 'shared/ui/datepicker';
import { SelectDayFunction } from '../lib/types';
import { useGetSlotsByDate } from '../lib/useGetSlotsByDate';
import { useAppDispatch } from 'shared/lib/store';
import { setSelectedDate } from 'entities/toolbar/timeslots/model/timeslotsSlice';

interface DatePickerProps {
	selectDateRef?: MutableRefObject<SelectDayFunction>;
}

export const DatePicker: FC<DatePickerProps> = ({ selectDateRef }) => {
	const { getSlotsByDate } = useGetSlotsByDate();
	const dispatch = useAppDispatch();

	const {
		selectedDate,
		isOpenCalendar,
		openCalendar,
		selectDayAndCloseCalendar,
		selectDay,
		nextDay,
		prevDay,
	} = useDatePicker({
		select: (date: Date) => {
			getSlotsByDate(date);
			dispatch(setSelectedDate(date))
		}
	});

	useEffect(() => {
		if (selectDateRef && selectDateRef.current) {
			selectDateRef.current = selectDay;
		}
	}, [selectDateRef, selectDay]);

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
