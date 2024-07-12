import { FC } from "react";
import { SlotButton } from "shared/ui/buttons/slotButton/slotButton";
import { TimeslotMapItem, TimeslotsMap } from "../../model/types";
import { Container, Timeslot } from "./styles";

interface TimeslotsListProps {
    time: string
    slots: TimeslotMapItem[]
    openSlotsList: (timeslot: TimeslotsMap) => void
    closeSlotsList: (hours: string) => void
    selectSlot: (slot: TimeslotMapItem) => void
}

export const TimeslotsList: FC<TimeslotsListProps> = ({time = '', slots = [], openSlotsList, closeSlotsList, selectSlot }) => {
    
    return (
        <Container 
            data-testid="slots-box" 
            onClick={() => {openSlotsList([time, slots])}}
        >
            <Timeslot 
                $isOpenSlot={slots[0].is_open}
                onClick={() => {closeSlotsList(time)}}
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