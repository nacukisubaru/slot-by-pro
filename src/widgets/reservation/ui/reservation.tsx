
import { Modal } from "shared/ui/modal";
import { ReservationCard } from "./reservationCard";
import { BasicCard } from "shared/ui/cards/basicCard";
import { HallmapTables } from "widgets/hallmapTables";
import { ReservationForm } from "features/reservationForm";


export const Reservation = () => {
    return (
        <Modal>
            <BasicCard>
                <HallmapTables hallmapId="hallmap-modal" hallmapContainerId="hallmap-modal-container" />
                <ReservationForm />
            </BasicCard>
        </Modal>
    );
}