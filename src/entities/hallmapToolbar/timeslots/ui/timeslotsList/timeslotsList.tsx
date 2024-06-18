import { FC } from "react";
import { SlotButton } from "shared/ui/buttons/slotButton/slotButton";
import { Flex } from "shared/ui/flex";

interface TimeslotsListProps {
    timeslots: TimeslotsMap[]
    openSlotsList: (timeslot: TimeslotsMap) => void
    closeSlotsList: (hour: number) => void
}

export const TimeslotsList: FC<TimeslotsListProps> = ({ timeslots, openSlotsList, closeSlotsList }) => {

    return (
        <Flex gap="5px">
            {timeslots.map((item: TimeslotsMap) => {
                return (
                    <Flex 
                        justify="center"
                        position="relative" 
                        gap="5px"
                        padding="13px 0 0 0" 
                        cursor="pointer"
                        onClick={() => {openSlotsList(item)}}
                    >
                        <Flex 
                            position="absolute" 
                            bottom="22px" 
                            padding="0 27px" 
                            cursor="pointer" 
                            onClick={() => {closeSlotsList(item[0])}}
                        >
                            {item[0]}
                        </Flex>
                        {item[1].map((slot: TimeslotMapItem) => {
                            if (slot.is_open) {
                                return <SlotButton>{slot.time}</SlotButton>
                            } else {
                                return <SlotButton />
                            }
                        })}
                    </Flex>
                )
            })}
        </Flex>
    );
}