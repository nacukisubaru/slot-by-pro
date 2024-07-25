import { Flex } from "shared/ui/flex";
import { LabelText } from "shared/ui/label";
import { Container } from "./styles";
import { useSlots } from "../lib/useSlots";
import { Slot } from "./slot";

export const Slots = () => {
    const {currentActive, bookingTimes, disabledBookingTime, activeSlot } = useSlots();

    return (
        <Container>
            <LabelText>Доступные слоты</LabelText>
            <Flex $gap="5px" $wrap="wrap">
                {bookingTimes.map(bookingTime => {
                    return <Slot 
                        currentSlot={currentActive} 
                        disabledSlot={disabledBookingTime} 
                        time={bookingTime.time} 
                        activeSlot={activeSlot} 
                    />;
                })}
            </Flex>
        </Container>
    );
}