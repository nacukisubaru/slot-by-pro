import { Guests } from "features/hallmapToolbar/guests";
import { DashboardContainer } from "widgets/dashboardContainer";
import { HallmapTables } from "widgets/hallmapTables";
import { TimeLine } from "widgets/hallmapToolbar";
import { Container } from "./styles";
import { OrderInfoPanel, OrderInfoProvider } from "entities/orders";
import { Modal, ModalProvider } from "shared/ui/modal";
import { Reservation } from "widgets/reservation/ui/reservation";
import { BasicCard } from "shared/ui/cards/basicCard";
import { ReservationForm } from "features/reservationForm";

export const HomePage = () => {
    return (
        <DashboardContainer>
            <TimeLine />
            <ModalProvider>
                <Container>
                    <HallmapTables />
                    <OrderInfoProvider>
                        <OrderInfoPanel />
                        <Guests />
                    </OrderInfoProvider>
                </Container>

                <Modal>
                    <BasicCard isRoundedCorners={false}>
                        <Container>
                            <HallmapTables
                                hallmapId="hallmap-modal"
                                hallmapContainerId="hallmap-modal-container"
                                mode={"select"}
                            />
                            {/* <ReservationForm /> */}
                        </Container>
                    </BasicCard>
                </Modal>

                {/* <Reservation /> */}
            </ModalProvider>
        </DashboardContainer>
    );
}