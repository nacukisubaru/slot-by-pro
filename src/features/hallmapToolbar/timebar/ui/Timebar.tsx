import { findTimeslotIndexByMinutesRange, openSlots, selectOpenedTimeslots, selectSelectedTimeslot, TimeslotMapItem } from "entities/toolbar/timeslots";
import { FC, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "shared/lib/store";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { Flex } from "shared/ui/flex";
import { TimeText } from "./styles";
import { formatTime } from "shared/lib/time";
import { subHours } from "date-fns";

interface TimebarProps {
    callback: (selectedTime: TimeslotMapItem) => void;
}

export const Timebar: FC<TimebarProps> = ({ callback }) => {
    const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
    const slots = useAppSelector(selectOpenedTimeslots);
    const [selectedSlotIndex, setSelectedSlotIndex] = useState(0);
    const [timebarSlots, setTimebarSlots] = useState<TimeslotMapItem[]>([]);
    const [isPrevClick, setPrevClick] = useState(false);
    const dispatch = useAppDispatch();

    const previousSlot = () => {
        if (selectedSlotIndex - 1 < 0) {
            let slotDate = new Date(slots[selectedSlotIndex].dt_start);
            slotDate = subHours(slotDate, 1);
            const formatedTime = formatTime({ day: slotDate });
            if (formatedTime) {
                const { hours } = formatedTime;
                dispatch(openSlots({ hours }));
            }
        }
        setPrevClick(true);
        setSelectedSlotIndex(prevIndex => Math.max(prevIndex - 1, 0));
    };

    const nextSlot = () => {
        if (selectedSlotIndex + 1 === slots.length) {
            const formatedTime = formatTime({ time: slots[selectedSlotIndex].dt_end });
            if (formatedTime) {
                const { hours } = formatedTime;
                dispatch(openSlots({ hours }));
            }
        }

        setSelectedSlotIndex(prevIndex => Math.min(prevIndex + 1, slots.length - 1));
    };

    const timebarSlotsInit = (slots: TimeslotMapItem[]) => {
        if (slots.length) {
            if (selectedSlotIndex === 0 && isPrevClick) {
                setSelectedSlotIndex(slots.length - 1);
                setPrevClick(false);
            } else {
                setSelectedSlotIndex(0);
            }

            const slotDay = new Date(slots[0].dt_start);
            if (slotDay.getUTCHours() === new Date().getHours()) {
                const slotIndex = findTimeslotIndexByMinutesRange(slots, new Date());
                if (slotIndex) {
                    setSelectedSlotIndex(slotIndex);
                }
            }

            setTimebarSlots(slots);
        }
    }

    useEffect(() => {
        timebarSlotsInit(slots);
    }, [slots]);

    useEffect(() => {
        const timeslot = timebarSlots[selectedSlotIndex];
        if (timeslot) {
            callback(timeslot);
        }
    }, [selectedSlotIndex])

    useEffect(() => {
        if (selectedTimeslot && timebarSlots.length) {
            const index = timebarSlots.findIndex(item => item.dt_start === selectedTimeslot.dt_start);
            if (index) {
                setSelectedSlotIndex(index);
            }
        }
    }, [selectedTimeslot])

    return (
        <Flex $justify="center" $alignItems="center" $margin="10px 0 10px 0px">
            <ArrowLeftIconButton onClick={previousSlot} />
            <TimeText>
                {timebarSlots[selectedSlotIndex]?.time}
            </TimeText>
            <ArrowRightIconButton onClick={nextSlot} />
        </Flex>
    );
}