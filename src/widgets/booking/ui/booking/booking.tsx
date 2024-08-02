
import { Modal } from "shared/ui/modal";
import { BasicCard } from "shared/ui/cards/basicCard";
import { GridContainer } from "./styles";
import { BookingContent } from "./bookingContent";
import { PersonProvider } from "entities/person";

export const Booking = () => {
    return (
        <Modal>
            <BasicCard isRoundedCorners={false} variant={"secondary"}>
                <GridContainer>
                    <PersonProvider>
                        <BookingContent />
                    </PersonProvider>
                </GridContainer>
            </BasicCard>
        </Modal>
    );
}