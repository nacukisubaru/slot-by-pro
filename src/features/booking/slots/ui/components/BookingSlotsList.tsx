import { Flex } from "shared/ui/flex";
import { useSlots } from "../../lib/hooks/useSlots";
import { BookingSlot } from "./BookingSlot";

export const BookingSlotsList = () => {
    const { currentActive, bookingTimes, disabledBookingTime, activeSlot } = useSlots();

    return (
        <Flex $gap="5px" $wrap="wrap">
            {bookingTimes.map(bookingTime => {
                return <BookingSlot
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