import { getTimeslots } from "entities/hallmapToolbar/timeslot/model/timeslotsThunk";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch } from "shared/lib/store";
import { TDay } from "shared/types";
import { DatePickerInput } from "shared/ui/datepicker";

export const DatePicker = () => {
    const dispatch = useAppDispatch();
    
    const selectDate = (day: TDay) => {
        if (day) {
            dispatch(getTimeslots({
                date_slot: formatWithLocale(day, 'yyyy-MM-dd')
            }));
        }
    }

    return (
        <>
            <DatePickerInput select={selectDate} />
        </>
    );
}