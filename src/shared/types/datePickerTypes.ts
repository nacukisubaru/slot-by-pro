import { DateRange } from "react-day-picker";

export interface DatePickerInputProps {
    select?: (date: TDay) => void
}

export interface DatePickerRangeProps {
    selectRange?: (dateRange: TDaysRange) => void
}

export type TDay =  Date | undefined;

export type TDaysRange = DateRange | undefined;