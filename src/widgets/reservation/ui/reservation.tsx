
import { Modal } from "shared/ui/modal";
import { BasicCard } from "shared/ui/cards/basicCard";
import { HallmapTables } from "widgets/hallmapTables";
import { ReservationForm } from "features/reservationForm";
import { Container } from "./styles";


export const Reservation = () => {
    return (
        <Modal>
            <BasicCard isRoundedCorners={false}>
                <Container>
                    <HallmapTables hallmapId="hallmap-modal" hallmapContainerId="hallmap-modal-container" mode="select"/>
                    <ReservationForm />
                </Container>
            </BasicCard>
        </Modal>
    );
}