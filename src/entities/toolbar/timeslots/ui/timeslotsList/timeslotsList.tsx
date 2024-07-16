import { FC, useEffect } from "react";
import { SlotButton } from "shared/ui/buttons/slotButton/slotButton";
import { TimeslotMapItem, TimeslotsMap } from "../../model/types";
import { Container, Timeslot } from "./styles";
import { formatTime } from "shared/lib/time";
import { scrollToSlot } from "../..";

interface TimeslotsListProps {
    time: string
    slots: TimeslotMapItem[]
    openSlotsList: (timeslot: TimeslotsMap) => void
    closeSlotsList: (hours: string) => void
    selectSlot: (slot: TimeslotMapItem) => void
}

export const TimeslotsList: FC<TimeslotsListProps> = ({time = '', slots = [], openSlotsList, closeSlotsList, selectSlot }) => {

    useEffect(() => {
        if (time && slots.length) {
            const formattedTime = formatTime({byUtc: false});
            if (formattedTime) {
                if (time === formattedTime.hours) {
                    const dateBySlot = new Date(slots[0].dt_start);
                    if (dateBySlot.getUTCDate() === new Date().getDate()) {
                        scrollToSlot(formattedTime.hours);
                    }
                }
            }
        }
    }, [time, slots]);

    const close = () => {
        closeSlotsList(time);
    }

    return (
        <Container 
            data-testid="slots-box" 
            onClick={() => {openSlotsList([time, slots])}}
        >
            <Timeslot 
                $isOpenSlot={slots[0].is_open}
                onClick={close}
                id={`hour-${time}`}
                role={`hour-${time}`}
            >
                {time}
            </Timeslot>
            {slots.map((slot: TimeslotMapItem) => {
                return <SlotButton 
                    key={slot.dt_start} 
                    isOpen={slot.is_open} 
                    isSelected={slot.selected} 
                    color={slot.color} onClick={() => {selectSlot(slot)}}
                >
                    {slot.time}
                </SlotButton>
            })}
        </Container>
    );
}