import { DateRange } from 'react-day-picker';

export interface DatePickerInputProps {
	selected?: TDay;
	isOpenCalendar?: boolean;
	onSelect?: (day: TDay) => void;
	onMonthChange?: (day: TDay) => void;
	leftControlClick: () => void;
	rightControlClick: () => void;
	dateTextClick: () => void;
}

export interface DatePickerRangeProps {
	selectRange?: (dateRange: TDaysRange) => void;
	defaultRange?: TDaysRange;
}

export type TDay = Date | undefined;

export type TDaysRange = DateRange | undefined;
