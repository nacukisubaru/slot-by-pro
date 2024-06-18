import { FC } from "react";
import { InView } from "react-intersection-observer";
import { SlotButton } from "shared/ui/buttons/slotButton/slotButton";
import { Flex } from "shared/ui/flex";

interface TimeslotsListProps {
    timeslot: TimeslotsMap
    view: boolean
    viewFirst: boolean
    openSlotsList: (timeslot: TimeslotsMap) => void
    closeSlotsList: (hour: number) => void
    updateSlots: (params: UpdateTimeslotParams) => void
}

export const TimeslotsList: FC<TimeslotsListProps> = ({ timeslot, view, viewFirst, openSlotsList, updateSlots, closeSlotsList }) => {

    return (
        <Flex
            justify="center"
            position="relative"
            gap="5px"
            padding="13px 0 0 0"
            cursor="pointer"
            onClick={() => { openSlotsList(timeslot) }}
        >
            <Flex
                position="absolute"
                bottom="22px"
                padding="0 27px"
                cursor="pointer"
                onClick={() => { closeSlotsList(timeslot[0]) }}
            >
                {timeslot[0]}
            </Flex>
            {timeslot[1].map((slot: TimeslotMapItem, index: number) => {
                if (view && timeslot[1].length - 1 === index) {
                    return ( 
                        <InView as="span" style={{marginTop: '-3px'}} onChange={(inView, entry) =>updateSlots({last: inView})}>
                            <SlotButton isOpen={slot.is_open}>{slot.time}</SlotButton>
                        </InView>
                    )
                } else if (viewFirst && index === 0) {
                    return ( 
                        <InView as="span" style={{marginTop: '-3px'}} onChange={(inView, entry) => updateSlots({first: inView})}>
                            <SlotButton isOpen={slot.is_open}>{slot.time}</SlotButton>
                        </InView>
                    )
                } else {
                    return <SlotButton isOpen={slot.is_open}>{slot.time}</SlotButton>
                }
            })}
        </Flex>
    );
}