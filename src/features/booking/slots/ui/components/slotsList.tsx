import { Flex } from "shared/ui/flex";
import { useSlots } from "../../lib/hooks/useSlots";
import { Slot } from "./slot";

export const SlotsList = () => {
    const { currentActive, bookingTimes, disabledBookingTime, activeSlot } = useSlots();

    return (
        <Flex $gap="5px" $wrap="wrap">
            {bookingTimes.map(bookingTime => {
                return <Slot
                    key={bookingTime.time}
                    currentSlot={currentActive}
                    disabledSlot={disabledBookingTime}
                    bookingTime={bookingTime}
                    activeSlot={activeSlot}
                />;
            })}
        </Flex>
    );
}