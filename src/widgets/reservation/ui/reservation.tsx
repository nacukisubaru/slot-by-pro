import { withModal } from "shared/ui/modal";
import { ReservationCard } from "./reservationCard";
import Modal from "shared/ui/modal/modal";

const ReservationWithModal = withModal(ReservationCard);
export const Reservation = () => {
    return (
        <Modal isOpen={true}><div>dsf</div></Modal>
        // <ReservationWithModal />
    );    
}