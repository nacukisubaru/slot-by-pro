import { useState } from "react";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useCalendarDatepicker } from "shared/lib/selectCalendar";
import { TDay } from "shared/types";
import { CalendarDatePicker } from "shared/ui/datepicker/calendarDatePicker";

export const SelectMenu = () => {
    const [selectedDate, setSelectedDate] = useState<TDay>(new Date());
    const { setDateString, isOpenCalendar } = useCalendarDatepicker();
    const handleDateChange = (date: TDay) => {
        if (date) {
            const dateString = formatWithLocale(date, 'dd MMMM yyyy');
            setDateString(dateString);
            setSelectedDate(date);
        }
    };

    return (
        <>
            <CalendarDatePicker
                selected={selectedDate}
                isOpenCalendar={isOpenCalendar}
                onSelect={handleDateChange}
                onMonthChange={handleDateChange}
            />
        </>
    );
};