import { DateRange } from "react-day-picker";

export interface DatePickerInputProps {
    select: (date: Date) => void
    currentDate?: Date
}

export type TDay =  Date | undefined;

export type TDaysRange = DateRange | undefined;