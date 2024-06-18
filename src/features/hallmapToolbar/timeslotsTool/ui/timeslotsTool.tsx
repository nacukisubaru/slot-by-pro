import { closeSlots, getTimeslots, openSlots, } from "entities/hallmapToolbar/timeslots";
import { TimeslotsList } from "entities/hallmapToolbar/timeslots";
import { useEffect } from "react";
import { formatWithLocale } from "shared/lib/datepicker/dateHelper";
import { useAppDispatch, useAppSelector } from "shared/lib/store";

export const TimeslotsTool = () => {
    const dispatch = useAppDispatch();
    const timeslots = useAppSelector(state => state.timeslotsReducer.timeslotsMap);

    useEffect(() => {
        dispatch(getTimeslots({
            date_slot: formatWithLocale(new Date(), 'yyyy-MM-dd')
        }));
    }, []);


    const openSlotsList = (timeslot: TimeslotsMap) => {
        const hour = timeslot[0];
        const timeslotItem: TimeslotMapItem[] = timeslot[1];
        if (!timeslotItem[0].is_open) {
            dispatch(openSlots({ hour }));
        }
    }

    const closeSlotsList = (hour: number) => {
        dispatch(closeSlots({ hour }));
    }

    return (
        <TimeslotsList 
            timeslots={timeslots} 
            openSlotsList={openSlotsList} 
            closeSlotsList={closeSlotsList} 
        />
    );
}