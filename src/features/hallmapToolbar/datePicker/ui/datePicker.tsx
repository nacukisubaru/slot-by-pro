import { getTimeslots } from "entities/toolbar/timeslots";
import { FC, MutableRefObject, useEffect } from "react";
import { useDatePicker } from "shared/lib/datepicker";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch } from "shared/lib/store";
import { DatePickerInput } from "shared/ui/datepicker"
import { SelectDayFunction } from "../lib/types";
import { useGetSlotsByDate } from "../lib/useGetSlotsByDate";

interface DatePickerProps {
    selectDateRef?: MutableRefObject<SelectDayFunction>
}

export const DatePicker: FC<DatePickerProps> = ({
    selectDateRef
}) => {

    // const dispatch = useAppDispatch();
    // const getSlotsByDate = (date: Date) => {
    //     const asyncTimeslots = getTimeslots({
    //         date_slot: formatWithLocale(date, 'yyyy-MM-dd')
    //     });
    //     console.log({asyncTimeslots})
    //     return dispatch(asyncTimeslots);
    // }

    const {getSlotsByDate} = useGetSlotsByDate();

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
        <div data-testid="date-picker-input">
            <DatePickerInput
                leftControlClick={prevDay}
                rightControlClick={nextDay}
                dateTextClick={openCalendar}
                onSelect={selectDayAndCloseCalendar}
                onMonthChange={selectDay}
                isOpenCalendar={isOpenCalendar}
                selected={selectedDate}
            />
        </div>
    )
}