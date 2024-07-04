import { selectOpenedTimeslots } from "entities/toolbar/timeslots";
import { FC, useEffect, useState } from "react";
import { useAppSelector } from "shared/lib/store";
import { ArrowLeftIconButton } from "shared/ui/buttons/iconButtons/arrowLeftIconButton";
import { ArrowRightIconButton } from "shared/ui/buttons/iconButtons/arrowRightIconButton";
import { Flex } from "shared/ui/flex";
import { TimeText } from "./styles";

interface TimebarProps {
    callback: (selectedTime: string) => void;
}
  
export const Timebar:FC<TimebarProps> = ({callback}) => {
    const slots = useAppSelector(selectOpenedTimeslots);
    const [selectedSlotIndex, setSelectedSlotIndex] = useState(0);

    const previousSlot = () => {
        setSelectedSlotIndex(prevIndex => Math.max(prevIndex - 1, 0));
    };

    const nextSlot = () => {
        setSelectedSlotIndex(prevIndex => Math.min(prevIndex + 1, slots.length - 1));
    };

    useEffect(() => {
        callback(slots[selectedSlotIndex])
    }, [selectedSlotIndex])

    return (
        <Flex $justify="center" $alignItems="center" $margin="10px 0 10px 0px">
            <ArrowLeftIconButton onClick={previousSlot} />
            <TimeText>
                {slots[selectedSlotIndex]?.time}
            </TimeText>
            <ArrowRightIconButton onClick={nextSlot} />
        </Flex>
    );
}