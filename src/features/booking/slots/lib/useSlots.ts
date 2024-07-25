import { selectActiveBookingTime, selectBookingTimes, selectDisableBookingTime } from "entities/toolbar/timeslots";
import { useEffect, useState } from "react";
import { useAppSelector } from "shared/lib/store";

export const useSlots = () => {
    const bookingTimes = useAppSelector(selectBookingTimes);
    const activeBookingTime = useAppSelector(selectActiveBookingTime);
    const disabledBookingTime = useAppSelector(selectDisableBookingTime);
    const [currentActive, setCurrentActive] = useState<string>('');
    
    const activeSlot = (time: string) => {
        if (time !== disabledBookingTime) { 
            setCurrentActive(time);
        }
    }

    useEffect(() => {
        setCurrentActive(activeBookingTime);
    }, [activeBookingTime])
    
    return {bookingTimes, currentActive, disabledBookingTime, activeSlot};
}