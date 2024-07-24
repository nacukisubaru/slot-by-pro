import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { Timeslot } from "../../model/types";

export const isCurrentDateSlotDate = (timeslot: Timeslot) => {
    const dateFromSlots = new Date(timeslot.dt_start);
    const date = new Date();
    const formatStr = 'yyyy-MM-dd';
    if (formatWithLocale(dateFromSlots, formatStr) !== formatWithLocale(date, formatStr)) {
        return false;
    }

    return true;
};