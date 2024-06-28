import { getTimeslots } from "entities/toolbar/timeslots";
import { FC, MutableRefObject, useEffect } from "react";
import { useDatePicker } from "shared/lib/datepicker";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch } from "shared/lib/store";
import { DatePickerInput } from "shared/ui/datepicker"
import { SelectDayFunction } from "../lib/types";

interface DatePickerProps {
    selectDateRef?: MutableRefObject<SelectDayFunction>
}

export const DatePicker: FC<DatePickerProps> = ({
    selectDateRef
}) => {

    const dispatch = useAppDispatch();
    const getSlotsByDate = (date: Date) => { 
        return dispatch(getTimeslots({
            date_slot: formatWithLocale(date, 'yyyy-MM-dd')
        }));    
    }

    const {
        selectedDate,
        isOpenCalendar,
        openCalendar,
        selectDayAndCloseCalendar,
        selectDay,
        nextDay,
        prevDay
    } = useDatePicker({ select: getSlotsByDate });

  
    useEffect(() => {
        if (selectDateRef && selectDateRef.current) {
            selectDateRef.current = selectDay;
        }
    }, [selectDateRef]);

    return (
        <DatePickerInput
            leftControlClick={prevDay}
            rightControlClick={nextDay}
            dateTextClick={openCalendar}
            onSelect={selectDayAndCloseCalendar}
            onMonthChange={selectDay}
            isOpenCalendar={isOpenCalendar}
            selected={selectedDate}
        />
    )
}