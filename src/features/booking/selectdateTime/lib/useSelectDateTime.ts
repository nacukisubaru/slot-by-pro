import { selectTime, selectTimesOptions, selectTimeslotDate } from "entities/toolbar/timeslots";
import { getBookingTimeslots } from "entities/toolbar/timeslots";
import { useCallback, useState } from "react";
import { formatISODate } from "shared/lib/datepicker";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { replaceTimeInISODate, timeToMinutes} from "shared/lib/time";
import { TDay, TNewValue } from "shared/types";

export const useSelectDateTime = () => {
    const timeslotDate = useAppSelector(selectTimeslotDate);
    const timeslotTime = useAppSelector(selectTime);
    const timesOptions = useAppSelector(selectTimesOptions);

    const [date, setDate] = useState(timeslotDate);
    const [guestCount, setGuest] = useState(1);
    const [duration, setDuration] = useState(15);
    const [time, setTimeString] = useState(timeslotTime);

    const dispatch = useAppDispatch();

    const setSlotDate = useCallback((date: TDay) => {
        if (date && time) {
            let isoDate = formatISODate(date);
            isoDate = replaceTimeInISODate(isoDate, time);
            setDate(isoDate);
            dispatch(getBookingTimeslots({dt_slot: isoDate, count: guestCount, duration}));
        }
    }, [dispatch, getBookingTimeslots, setDate, time, duration, guestCount]);

    const setGuests = (option: TNewValue) => {
        if (option) {
            setGuest(Number(option.value));
            dispatch(getBookingTimeslots({dt_slot: date, count: Number(option.value), duration}));
        }
    }

    const setTime = (option: TNewValue) => {
        if (option) {
            const timeValue = option.value;
            const dt_slot = replaceTimeInISODate(date, timeValue);
            setTimeString(timeValue);
            setDate(dt_slot);
            dispatch(getBookingTimeslots({count: guestCount, dt_slot, duration }));
        }
    }

    const setDurationTime = (option: TNewValue) => {
        if (option) {
           const duration = timeToMinutes(option.value);
           setDuration(duration);
           dispatch(getBookingTimeslots({count: guestCount, duration, dt_slot: date }));
        }
    }

    return { setGuests, setTime, setDurationTime, setSlotDate, timesOptions, timeslotDate };
}