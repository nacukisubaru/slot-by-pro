import { getResourcesFree } from "entities/hallmap";
import { FC, useEffect } from "react";
import { TEXT_COLOR } from "shared/consts";
import { useAppDispatch } from "shared/lib/store";
import { ButtonContained } from "shared/ui/buttons/buttonContained";

interface SlotProps {
    currentSlot: string,
    disabledSlot: string,
    time: string,
    date: string,
    duration: number,
    activeSlot: (time: string) => void
}

export const Slot: FC<SlotProps> = ({
    currentSlot,
    disabledSlot,
    time,
    date,
    duration,
    activeSlot
}) => {
    const dispatch = useAppDispatch();
    
    const clickBySlotHandler = () => {
        activeSlot(time);
        dispatch(getResourcesFree({
            dt_requested_start: date,
            duration
        }));
    }

    // useEffect(() => {
    //     if (currentSlot === time) {
    //         dispatch(getResourcesFree({
    //             dt_requested_start: date,
    //             duration
    //         }));
    //     }
    // }, [currentSlot, time, date, duration, dispatch]);
    
    return (
        <ButtonContained
            padding="8px 12px"
            background={currentSlot !== time && "white"}
            color={time === disabledSlot ? 'grey' : currentSlot !== time && TEXT_COLOR}
            onClick={clickBySlotHandler}
            hover={false}
        >
            {time}
        </ButtonContained>
    );
}