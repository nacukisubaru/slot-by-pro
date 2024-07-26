import { FC, useEffect, useState } from "react";
import { useOutsideClickClose } from "shared/lib/datepicker";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { MenuCalendarContext, SelectCalendarProviderProps } from "shared/lib/selectCalendar";
import { TDay } from "shared/types";

export const SelectCalendarProvider: FC<SelectCalendarProviderProps> = ({ children, setDate, date }) => {
    const [dateString, setDateString] = useState<string>(formatWithLocale(new Date(), 'dd MMMM yyyy'));
    const [selectedDate, setSelectedDate] = useState<TDay>(new Date());
    const [isOpenCalendar, setOpenCalendar] = useState(false);

    const closeCalendar = () => {
        if (isOpenCalendar) {
            setOpenCalendar(false);
        }
    }

    useOutsideClickClose(closeCalendar, 'date-select-input');

    const toggleCalendarMenu = () => {
        setOpenCalendar(!isOpenCalendar);
    }

    useEffect(() => {
        setDate && setDate(selectedDate);
    }, [selectedDate, setDate]);

    useEffect(() => {
        if (date) {
            const day = new Date(date);
            setDateString(formatWithLocale(day, 'dd MMMM yyyy'));
            setSelectedDate(day);
        }
    }, [date]);

    return (
        <MenuCalendarContext.Provider value={{ setDateString, toggleCalendarMenu, setSelectedDate, isOpenCalendar, dateString, selectedDate }} >
            {children}
        </MenuCalendarContext.Provider>
    );
}