import { useEffect, useState } from "react";
import { ru } from "date-fns/locale";
import { format } from 'date-fns'
import { DateRange } from "react-day-picker";
import { TDay, TDaysRange } from "shared/types";

interface useDatePickerParams {
    select?: (date: TDay) => void, 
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

    const selectDay = (day: TDay) => {
        if (day) {
            setDayByFormat(day);
            setSelectedDate(day);
            params.select && params.select(day);
        }
    }

    const selectDaysRange = (daysRange: TDaysRange) => {
        setDaysRangeFormat(daysRange);
        setDaysRange(daysRange);
        params.selectRange && params.selectRange(daysRange);
    }

    const formatWithLocale = (day: TDay, formatString: string) => {
        if (day) {
            return format(day, formatString, {locale: ru});
        }

        return false;
    }

    const setDayByFormat = (day: TDay) => {
        const dayMonth = formatWithLocale(day, `dd MMMM`);
        const dayOfWeek = formatWithLocale(day, `eeeeee`);
        if (dayMonth && dayOfWeek) {
            const dayStr = dayMonth + ' ' + dayOfWeek.toUpperCase();
            setSelectedDateByFormat(dayStr);
        }
    }

    const setDaysRangeFormat = (daysRange: TDaysRange) => {
        const format = `dd MMMM yyyy`;
        const from = formatWithLocale(daysRange?.from, format);
        const to = formatWithLocale(daysRange?.to, format);

        let daysRangeStr = '';
        if (from && !to) {
            daysRangeStr = from + ' -';
        } else if (from && to) {
            daysRangeStr = from + ' - '  + to;
        }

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