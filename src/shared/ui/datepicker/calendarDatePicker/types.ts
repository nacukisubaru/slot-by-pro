import { DaySelectionMode, SelectRangeEventHandler } from 'react-day-picker';
import { TimeRange } from 'shared/lib/datepicker';
import { TDay, TDaysRange } from 'shared/types';

export interface TimePickerProps {
	timeValue?: string;
	timeRange?: TimeRange | undefined;
	onTimeChange: (time: string, isStart?: boolean) => void;
}

export interface CalendarDatePickerProps {
	isOpenCalendar?: boolean;
	selectedRange?: TDaysRange;
	selected?: TDay;
	mode?: DaySelectionMode;
	onSelect?: (day: TDay) => void;
	onSelectRange?: SelectRangeEventHandler | undefined;
	onMonthChange?: (day: TDay) => void;
	timePicker?: TimePickerProps;
}
