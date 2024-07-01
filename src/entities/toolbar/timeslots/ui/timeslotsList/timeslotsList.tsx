import { FC } from "react";
import { SlotButton } from "shared/ui/buttons/slotButton/slotButton";
import { Flex } from "shared/ui/flex";
import { TimeslotMapItem, TimeslotsMap } from "../../model/types";
import { Timeslot } from "./styles";

interface TimeslotsListProps {
    timeslot: TimeslotsMap
    openSlotsList: (timeslot: TimeslotsMap) => void
    closeSlotsList: (hours: string) => void
    selectSlot: (slot: TimeslotMapItem) => void
}

export const TimeslotsList: FC<TimeslotsListProps> = ({ timeslot, openSlotsList, closeSlotsList, selectSlot }) => {
    
    return (
        <Flex
            $justify="center"
            $position="relative"
            $gap="5px"
            $padding="13px 0 0 0"
            $cursor="pointer"
            role={`hour-${timeslot[0]}-open`}
            onClick={() => {openSlotsList(timeslot)}}
        >
            <Timeslot 
                $isOpenSlot={timeslot[1][0].is_open}
                onClick={() => {closeSlotsList(timeslot[0])}}
                id={`hour-${timeslot[0]}`}
                role={`hour-${timeslot[0]}`}
            >
                {timeslot[0]}
            </Timeslot>
            {timeslot[1].map((slot: TimeslotMapItem) => {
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