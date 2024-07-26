import { FC, useState } from "react";
import { useOutsideClickClose } from "shared/lib/datepicker";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { MenuCalendarContext, SelectCalendarProviderProps } from "shared/lib/selectCalendar";

export const SelectCalendarProvider: FC<SelectCalendarProviderProps> = ({ children }) => {
    const [dateString, setDateString] = useState<string>(formatWithLocale(new Date(), 'dd MMMM yyyy'));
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


    return (
        <MenuCalendarContext.Provider value={{ setDateString, toggleCalendarMenu, isOpenCalendar, dateString }} >
            {children}
        </MenuCalendarContext.Provider>
    );
}