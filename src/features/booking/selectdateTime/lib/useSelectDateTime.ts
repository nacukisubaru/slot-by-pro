import { selectTimeslotDate } from "entities/toolbar/timeslots";
import { getBookingTimeslots } from "entities/toolbar/timeslots";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { replaceTimeInISODate, timeToMinutes} from "shared/lib/time";
import { TNewValue } from "shared/types";

export const useSelectDateTime = () => {
    const timeslotDate = useAppSelector(selectTimeslotDate);

    const [date, setDate] = useState(timeslotDate);
    const [guestCount, setGuest] = useState(0);
    const [duration, setDuration] = useState(0);

    const dispatch = useAppDispatch();

    const setGuests = useCallback((option: TNewValue) => {
        if (option) {
            setGuest(Number(option.value));
            dispatch(getBookingTimeslots({dt_slot: date, count: Number(option.value), duration}));
        }
    }, [ dispatch, date, duration]);

    const setTime = useCallback((option: TNewValue) => {
        if (option) {
            const dt_slot = replaceTimeInISODate(date, option.value);
            console.log({dt_slot})

            setDate(dt_slot);
            dispatch(getBookingTimeslots({count: guestCount, dt_slot, duration }));
        }
    }, [ dispatch, guestCount, date, duration])

    const setDurationTime = useCallback((option: TNewValue) => {
        if (option) {
           const duration = timeToMinutes(option.value);
           setDuration(duration);
           dispatch(getBookingTimeslots({count: guestCount, duration, dt_slot: date }));
        }
    }, [date, guestCount]);


    return { setGuests, setTime, setDurationTime };
}