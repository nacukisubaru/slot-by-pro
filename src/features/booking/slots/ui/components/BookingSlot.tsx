import { BookingTime } from "entities/toolbar/timeslots";
import { FC } from "react";
import { TEXT_COLOR } from "shared/consts";
import { ButtonContained } from "shared/ui/buttons/buttonContained";

interface SlotProps {
    currentSlot: string,
    disabledSlot: string,
    bookingTime: BookingTime
    activeSlot: (bookingTime: BookingTime) => void
}

export const BookingSlot: FC<SlotProps> = ({
    currentSlot,
    disabledSlot,
    bookingTime,
    activeSlot
}) => {
    
    const clickBySlotHandler = () => {
        activeSlot(bookingTime);
    }
    
    return (
        <ButtonContained
            padding="8px 12px"
            background={currentSlot !== bookingTime.time && "white"}
            color={bookingTime.time === disabledSlot ? 'grey' : currentSlot !== bookingTime.time && TEXT_COLOR}
            onClick={clickBySlotHandler}
            hover={false}
        >
            {bookingTime.time}
        </ButtonContained>
    );
}