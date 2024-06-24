import { FC } from "react";
import { SlotButton } from "shared/ui/buttons/slotButton/slotButton";
import { Flex } from "shared/ui/flex";
import { TimeslotMapItem, TimeslotsMap, TimeslotsMap } from "../../model/types";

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
            onClick={() => {openSlotsList(timeslot)}}
        >
            <Flex
                $position="absolute"
                $bottom="22px"
                $padding="0 27px"
                $cursor="pointer"
                onClick={() => {closeSlotsList(timeslot[0])}}
                id={`hour-${timeslot[0]}`}
            >
                {timeslot[0]}
            </Flex>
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