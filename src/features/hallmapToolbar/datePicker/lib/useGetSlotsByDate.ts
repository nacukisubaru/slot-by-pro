import { getTimeslots } from "entities/toolbar/timeslots";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch } from "shared/lib/store";

export const useGetSlotsByDate = () => {
    const dispatch = useAppDispatch();
    const getSlotsByDate = (date: Date) => {
        const asyncTimeslots = getTimeslots({
            date_slot: formatWithLocale(date, 'yyyy-MM-dd')
        });
        console.log({asyncTimeslots})
        return dispatch(asyncTimeslots);
    }

    return {getSlotsByDate};
}