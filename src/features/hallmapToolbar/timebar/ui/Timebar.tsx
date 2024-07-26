import { findTimeslotIndexByMinutesRange, getTimeslotIndexByHours, openSlots, selectOpenedTimeslots, selectSelectedTimeslot, selectTimeslotsMap, TimeslotMapItem } from "entities/toolbar/timeslots";
import { FC, useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { Container, TimeText } from "./styles";
import { formatTime } from "shared/lib/time";
import { subHours } from "date-fns";
import { getOrdersByDateTime } from "entities/orders";

export const Timebar: FC = () => {
    const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
    const slots = useAppSelector(selectOpenedTimeslots);
    const timeslots = useAppSelector(selectTimeslotsMap);
    const [selectedSlotIndex, setSelectedSlotIndex] = useState(0);
    const dispatch = useAppDispatch();

    const previousSlot = () => {
        if (selectedSlotIndex - 1 < 0) {
            const currentSlot = slots[selectedSlotIndex];
            if (currentSlot && currentSlot.dt_start) {
                let slotDate = new Date(currentSlot.dt_start);
                slotDate = subHours(slotDate, 1);
                const formatedTime = formatTime({ day: slotDate });
                if (formatedTime) {
                    const { hours } = formatedTime;

                    const slotIndex = getTimeslotIndexByHours(timeslots, hours);
                    if (slotIndex > -1) {
                        dispatch(openSlots({ hours }));
                        setSelectedSlotIndex(slots.length - 1);
                    }

                    return;
                }
            }
        }

        setSelectedSlotIndex(prevIndex => Math.max(prevIndex - 1, 0));
    };

    const nextSlot = () => {
        if (selectedSlotIndex + 1 === slots.length) {
            const currentSlot = slots[selectedSlotIndex];
            if (currentSlot && currentSlot.dt_end) {
                const formatedTime = formatTime({ time: currentSlot.dt_end });

                if (formatedTime) {
                    const { hours } = formatedTime;
                    const slotIndex = getTimeslotIndexByHours(timeslots, hours);
                    if (slotIndex !== timeslots.length - 1) {
                        dispatch(openSlots({ hours }));
                        setSelectedSlotIndex(0);
                    }

                    return;
                }
            }
        }

        setSelectedSlotIndex(prevIndex => Math.min(prevIndex + 1, slots.length - 1));
    };

    const selectSlotByCurrentTime = useCallback((slots: TimeslotMapItem[]) => {
        if (slots.length) {
            const slotDay = new Date(slots[0].dt_start);
            if (slotDay.getUTCHours() === new Date().getHours()) {
                const slotIndex = findTimeslotIndexByMinutesRange(slots, new Date());
                if (slotIndex) {
                    setSelectedSlotIndex(slotIndex);
                }
            }
        }
    }, []);

    const setSelectedSlot = useCallback((selectedTimeslot: TimeslotMapItem) => {
        if (selectedTimeslot) {
            const index = slots.findIndex(item => item.dt_start === selectedTimeslot.dt_start);
            if (index != -1) {
                setSelectedSlotIndex(index);
            }
        }
    }, [slots]);

    const getOrderByDate = useCallback((timeslot: TimeslotMapItem) => {
        dispatch(getOrdersByDateTime({dt_start: timeslot.dt_start}))
    }, [dispatch])
    
    useEffect(() => {
        selectSlotByCurrentTime(slots);
    }, [slots, selectSlotByCurrentTime]);

    useEffect(() => {
        const timeslot = slots[selectedSlotIndex];
        if (timeslot) {
            getOrderByDate(timeslot);
        }
    }, [selectedSlotIndex, slots, getOrderByDate])
    
    useEffect(() => {
        setSelectedSlot(selectedTimeslot);
    }, [selectedTimeslot, setSelectedSlot])

    return (
        <Container>
            <ArrowLeftIconButton onClick={previousSlot} />
            <TimeText>
                {slots[selectedSlotIndex]?.time}
            </TimeText>
            <ArrowRightIconButton onClick={nextSlot} />
        </Container>
    );
}