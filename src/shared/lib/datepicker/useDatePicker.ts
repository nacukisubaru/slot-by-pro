import { useEffect, useState } from "react";
import { ru } from "date-fns/locale";
import { format } from 'date-fns'
import { DateRange } from "react-day-picker";
import { TDay } from "shared/types";

export const useDatePicker = () => {
    const [selectedDate, setSelectedDate] = useState<TDay>(new Date());
    const [selectedDateByFormat, setSelectedDateByFormat] = useState<string>('');
    const [range, setRange] = useState<DateRange | undefined>();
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

    // const selectRangeAndCloseCalendar = (daysRange: TDay) => {
    //     setOpenCalendar(false);
    // }

    const selectDay = (day: TDay) => {
        if (day) {
            setDayByFormat(day);
            setSelectedDate(day);
        }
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

    // useEffect (() => {
    //     if (currentDate) {
    //         setDayByFormat(currentDate);
    //         setSelectedDate(currentDate);
    //     }
    // }, [currentDate]);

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
        setRange,
        range,
        selectedDateByFormat,
        isOpenCalendar,
        selectedDate
    };
}