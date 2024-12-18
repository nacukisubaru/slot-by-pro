import { TDay, TDaysRange } from 'shared/types';

export interface useDatePickerParams {
	select?: (date: Date) => void | Promise<any>;
	selectRange?: (date: TDaysRange) => void;
	onSelect?: (date: Date) => void;
	selectedDate: TDay,
	setSelectedDate: (date: TDay) => void;
}

export type TimeRange = {
	from?: string;
	to?: string;
};
