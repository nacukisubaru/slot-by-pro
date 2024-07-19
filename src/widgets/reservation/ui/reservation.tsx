
import { Modal } from "shared/ui/modal";
import { BasicCard } from "shared/ui/cards/basicCard";
import { HallmapTables } from "widgets/hallmapTables";
import { Container } from "./styles";
import { ReservationPanel } from "./reservationPanel";


export const Reservation = () => {
    return (
        <Modal>
            <BasicCard isRoundedCorners={false} variant={"secondary"}>
                <Container>
                    <HallmapTables 
                        hallmapId="hallmap-modal" 
                        hallmapContainerId="hallmap-modal-container" 
                        mode="select"
                    />
                    <ReservationPanel />
                </Container>
            </BasicCard>
        </Modal>
    );
}