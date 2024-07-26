import { useState } from "react";
import { DateRange } from "react-day-picker";
import { TDay, TDaysRange } from "shared/types";
import { formatWithLocale } from "./dateHelper";
import { useOutsideClickClose } from "./useOutsideClickClose";

interface useDatePickerParams {
    select?: (date: Date) => void | Promise<any>, 
    selectRange?: (date: TDaysRange) => void
}

export const useDatePicker = (params?: useDatePickerParams) => {
    const [selectedDate, setSelectedDate] = useState<TDay>(new Date());
    const [daysRange, setDaysRange] = useState<DateRange | undefined>();
    const [isOpenCalendar, setOpenCalendar] = useState<boolean>(false);
    
    const closeCalendar = () => {
        if (isOpenCalendar) {
            setOpenCalendar(false);
        }
    }

    useOutsideClickClose(closeCalendar, 'date-picker');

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
            day = new Date(day);
            setSelectedDate(day);
            if (params && params.select) { 
                return params.select(day);
            }
        }
    }

    const selectDaysRange = (daysRange: TDaysRange) => {
        setDaysRange(daysRange);
        params && params.selectRange && params.selectRange(daysRange);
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
        if (day) {
            selectDay(day);
        }
    }

    const nextDay = () => {
        setDay(selectedDate, 'plus');
    }

    const prevDay = () => {
        setDay(selectedDate, 'minus');
    }
    
    return {
        prevDay, 
        nextDay, 
        setDay, 
        formatWithLocale, 
        selectDayAndCloseCalendar,
        openCalendar,
        selectDay,
        setSelectedDate,
        setDaysRange,
        selectDaysRangeAndCloseCalendar,
        daysRange,
        isOpenCalendar,
        selectedDate
    };
}