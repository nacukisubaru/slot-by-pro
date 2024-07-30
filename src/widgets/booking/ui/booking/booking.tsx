
import { Modal } from "shared/ui/modal";
import { BasicCard, BasicCardProvider } from "shared/ui/cards/basicCard";
import { GridContainer } from "./styles";
import { BookingContent } from "./bookingContent";

export const Booking = () => {
    return (
        <Modal>
            <BasicCard isRoundedCorners={false} variant={"secondary"}>
                <GridContainer>
                    <BasicCardProvider>
                        <BookingContent />
                    </BasicCardProvider>
                </GridContainer>
            </BasicCard>
        </Modal>
    );
}