import { Guests } from "features/hallmapToolbar/guests";
import { DashboardContainer } from "widgets/dashboardContainer";
import { HallmapTables } from "widgets/hallmapTables";
import { TimeLine } from "widgets/hallmapToolbar";
import { Container } from "./styles";
import { OrderInfoPanel, OrderInfoProvider } from "entities/orders";
import { ModalProvider } from "shared/ui/modal";
import { Reservation } from "widgets/reservation/ui/reservation";

export const HomePage = () => {
    return (
        <DashboardContainer>
            <TimeLine />
            <ModalProvider>
                <Container>
                    <HallmapTables 
                        hallmapId="hallmap" 
                        hallmapContainerId="hallmap-container"  
                    />
                    <OrderInfoProvider>
                        <OrderInfoPanel />
                        <Guests />
                    </OrderInfoProvider>
                </Container>
                <Reservation />
            </ModalProvider>
        </DashboardContainer>
    );
}