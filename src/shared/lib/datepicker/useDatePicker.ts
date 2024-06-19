import { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import { TDay, TDaysRange } from "shared/types";
import { formatDateToDayMonthAndWeek, formatDateToDaysRangeStr, formatWithLocale } from "./dateHelper";
interface useDatePickerParams {
    select?: (date: Date) => void | Promise<any>, 
    selectRange?: (date: TDaysRange) => void
}

export const useDatePicker = (params: useDatePickerParams) => {
    const [selectedDate, setSelectedDate] = useState<TDay>(new Date());
    const [selectedDateByFormat, setSelectedDateByFormat] = useState<string>('');
    const [daysRange, setDaysRange] = useState<DateRange | undefined>();
    const [daysRangeByFormat, setDaysRangeByFormat] = useState<string>('');
    const [isOpenCalendar, setOpenCalendar] = useState<boolean>(false);

    const openCalendar = () => {
        if (isOpenCalendar) {
            setOpenCalendar(false);
        } else {
            setOpenCalendar(true);
        }
    }

    const selectDayAndCloseCalendar = (day: TDay) => {
        setOpenCalendar(false);
        selectDay(day);
    }

    const selectDaysRangeAndCloseCalendar = (daysRange: TDaysRange) => {
        if (daysRange?.to) {
            setOpenCalendar(false);
        }

        selectDaysRange(daysRange);
    }

    const selectDay = (day: TDay): Promise<any> | void => {
        if (day) {
            setDayByFormat(day);
            setSelectedDate(day);
            if (params.select) { 
                return params.select(day);
            }
        }
    }

    const selectDaysRange = (daysRange: TDaysRange) => {
        setDaysRangeFormat(daysRange);
        setDaysRange(daysRange);
        params.selectRange && params.selectRange(daysRange);
    }

    const setDayByFormat = (day: TDay) => {
        const result = formatDateToDayMonthAndWeek(day);
        if (result) {
            setSelectedDateByFormat(result);
        }
    }

    const setDaysRangeFormat = (daysRange: TDaysRange) => {
        const daysRangeStr = formatDateToDaysRangeStr(daysRange);
        setDaysRangeByFormat(daysRangeStr);
    }

    const increaseOrDecreaseDay = (day: TDay, action: string = 'plus') => {
        if (day) {
            let newDate = 0;
            if (action === 'plus') {
                newDate = day.getDate() + 1;
            } else if (action === 'minus') {
                newDate = day.getDate() - 1;
            }

            day.setDate(newDate);
            return day;
        }
    }

    const setDay = (day: TDay, action: string = 'plus') => {
        day = increaseOrDecreaseDay(day, action);
        setSelectedDate(day);
        setDayByFormat(day);
        params.select && params.select(day);
    }

    const nextDay = () => {
        setDay(selectedDate, 'plus');
    }

    const prevDay = () => {
        setDay(selectedDate, 'minus');
    }
    
    useEffect(() => {
        setDayByFormat(new Date());
    }, []);

    return {
        prevDay, 
        nextDay, 
        setDay, 
        setDayByFormat, 
        formatWithLocale, 
        selectDayAndCloseCalendar,
        openCalendar,
        selectDay,
        setSelectedDate,
        setDaysRange,
        selectDaysRangeAndCloseCalendar,
        daysRange,
        daysRangeByFormat,
        selectedDateByFormat,
        isOpenCalendar,
        selectedDate
    };
}