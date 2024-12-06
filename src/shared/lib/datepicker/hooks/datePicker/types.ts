import { TDaysRange } from 'shared/types';

export interface useDatePickerParams {
	select?: (date: Date) => void | Promise<any>;
	selectRange?: (date: TDaysRange) => void;
	onSelect?: (date: Date) => void;
}

export type TimeRange = {
	from?: string;
	to?: string;
};
