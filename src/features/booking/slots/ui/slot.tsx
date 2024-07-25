import { FC } from "react";
import { TEXT_COLOR } from "shared/consts";
import { ButtonContained } from "shared/ui/buttons/buttonContained";

interface SlotProps {
    currentSlot: string,
    disabledSlot: string,
    time: string,
    activeSlot: (time: string) => void
}

export const Slot: FC<SlotProps> = ({
    currentSlot,
    disabledSlot,
    time,
    activeSlot
}) => {

    return (
        <ButtonContained
            padding="8px 12px"
            background={currentSlot !== time && "white"}
            color={time === disabledSlot ? 'grey' : currentSlot !== time && TEXT_COLOR}
            onClick={() => { activeSlot(time) }}
            hover={false}
        >
            {time}
        </ButtonContained>
    );
}