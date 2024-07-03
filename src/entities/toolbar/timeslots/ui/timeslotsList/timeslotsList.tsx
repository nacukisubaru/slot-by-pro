import { FC } from "react";
import { SlotButton } from "shared/ui/buttons/slotButton/slotButton";
import { Flex } from "shared/ui/flex";
import { TimeslotMapItem, TimeslotsMap } from "../../model/types";
import { Timeslot } from "./styles";

interface TimeslotsListProps {
    time: string
    slots: TimeslotMapItem[]
    openSlotsList: (timeslot: TimeslotsMap) => void
    closeSlotsList: (hours: string) => void
    selectSlot: (slot: TimeslotMapItem) => void
}

export const TimeslotsList: FC<TimeslotsListProps> = ({time = '', slots = [], openSlotsList, closeSlotsList, selectSlot }) => {
    
    return (
        <Flex
            $justify="center"
            $position="relative"
            $gap="5px"
            $padding="13px 0 0 0"
            $cursor="pointer"
            onClick={() => {openSlotsList([time, slots])}}
            data-testid="slots-box"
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
        </Flex>
    );
}