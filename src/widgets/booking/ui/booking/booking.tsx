
import { Modal } from "shared/ui/modal";
import { BasicCard } from "shared/ui/cards/basicCard";
import { HallmapTables } from "widgets/hallmapTables";
import { Container } from "./styles";
import { BookingPanel } from "./bookingPanel";


export const Booking = () => {
    return (
        <Modal>
            <BasicCard isRoundedCorners={false} variant={"secondary"}>
                <Container>
                    <HallmapTables 
                        hallmapId="hallmap-modal" 
                        hallmapContainerId="hallmap-modal-container" 
                        mode="select"
                    />
                    <BookingPanel />
                </Container>
            </BasicCard>
        </Modal>
    );
}