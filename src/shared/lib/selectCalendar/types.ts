import { ReactNode } from 'react';
import { ControlProps, GroupBase } from 'react-select';
import { TDay } from 'shared/types';

export interface MenuCalendarContextType {
	dateString: string;
	selectedDate: TDay;
	setDateString: (dateString: string) => void;
	setSelectedDate: (day: TDay) => void;
	toggleCalendarMenu: () => void;
	setDate?: (day: TDay) => void;
	isOpenCalendar: boolean;
	isDisabled?: boolean;
}

export interface SelectCalendarProviderProps {
	children: ReactNode;
	date?: string;
	setDate?: (day: TDay) => void;
	prohibitOpening?: boolean;
}

interface Option {
	value: string;
	label: string;
}

export type TControlProps = ControlProps<Option, false, GroupBase<Option>>;
