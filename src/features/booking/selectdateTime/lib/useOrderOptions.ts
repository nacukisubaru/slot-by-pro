import { formatTime, minutesToTime } from "shared/lib/time";
import { selectOrderDetail, updateBookingDate } from "entities/orders";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { useEffect, useState } from "react";
import { Option } from "shared/types";

export const useOrderOptions = (timesOption: Option, timeslotDate: string) => {
    const orderDetail = useAppSelector(selectOrderDetail);
    const [dateOption, setDateOption] = useState(!orderDetail ? timeslotDate : '');
    const [timeOption, setTimeOption] = useState(!orderDetail ? timesOption : null);
    const [guestsOption, setGuestsOption] = useState(!orderDetail ? { value: '1', label: '1' } : null);
    const [durationOption, setDurationOption] = useState(!orderDetail ? { value: '02:30', label: '02:30' } : null);

    const dispatch = useAppDispatch();
    
    useEffect(() => {
        if (orderDetail) {
            const dateTime = orderDetail.appointment;
            const formattedTime = formatTime({time: dateTime.dt_start, byUtc: true});
            setDateOption(dateTime.dt_start);

            if (formattedTime) {
                setTimeOption({
                    label: formattedTime.time,
                    value: formattedTime.time,
                });
                dispatch(updateBookingDate({date: dateTime.dt_start}));
            }

            const guests = orderDetail.appointment.participants_count;
            setGuestsOption({label: guests.toString(), value: guests.toString()});

            const duration = orderDetail.appointment.duration;
            const durationTime = minutesToTime(duration);
            setDurationOption({ value: durationTime, label: durationTime });
        }
    }, [orderDetail, dispatch]);

    return {
        dateOption,
        timeOption,
        guestsOption,
        durationOption
    }
}