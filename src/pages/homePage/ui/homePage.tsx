import { Guests } from "features/hallmapToolbar/guests";
import { DashboardContainer } from "widgets/dashboardContainer";
import { HallmapTables } from "widgets/hallmapTables";
import { TimeLine } from "widgets/hallmapToolbar";
import { Container } from "./styles";
import { OrderInfoProvider } from "entities/orders";
import { lazy } from "react";

const Booking = lazy(() => import('widgets/booking').then(module => ({ default: module.Booking })));
const OrderInfoPanel = lazy(() => import('entities/orders').then(module => ({ 
    default: module.OrderInfoPanel
})));

export const HomePage = () => {
    return (
        <DashboardContainer>
            <TimeLine />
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
            <Booking />
        </DashboardContainer>
    );
}