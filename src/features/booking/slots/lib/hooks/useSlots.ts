import { updateBookingDate } from "entities/orders";
import { selectActiveBookingTime, selectBookingTimes, selectDisableBookingTime, selectTimeslotDate } from "entities/toolbar/timeslots";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { replaceTimeInISODate } from "shared/lib/time";
import { useBookingSlots } from "./useBookingSlots";

export const useSlots = () => {
    const bookingTimes = useAppSelector(selectBookingTimes);
    const activeBookingTime = useAppSelector(selectActiveBookingTime);
    const disabledBookingTime = useAppSelector(selectDisableBookingTime);
    const timeslotDate = useAppSelector(selectTimeslotDate);
    const {setCurrentActive, currentActive} = useBookingSlots()

    //const [currentActive, setCurrentActive] = useState<string>('');
    const dispatch = useAppDispatch();

    const activeSlot = (time: string) => {
        if (time !== disabledBookingTime) { 
            setCurrentActive(time);
            const date = replaceTimeInISODate(timeslotDate, time);
            dispatch(updateBookingDate({date}));
        }
    }

    useEffect(() => {
        setCurrentActive(activeBookingTime);
    }, [activeBookingTime])
    
    return {bookingTimes, currentActive, disabledBookingTime, activeSlot};
}