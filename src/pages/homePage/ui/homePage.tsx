
import { DashboardContainer } from "widgets/dashboardContainer";
import { TimeLine } from "widgets/hallmapToolbar";
import { Container } from "./styles";
import { OrderInfoProvider } from "entities/orders";
import { lazy } from "react";

const Booking = lazy(() => import('widgets/booking').then(module => ({ default: module.Booking })));
const OrderInfoPanel = lazy(() => import('entities/orders').then(module => ({
    default: module.OrderInfoPanel
})));

const HallmapTables = lazy(() => import('widgets/hallmapTables').then(module => ({
    default: module.HallmapTables
})));

const Guests = lazy(() => import('features/hallmapToolbar/guests').then(module => ({
    default: module.Guests
})));

export const HomePage = () => {
    return (
        <DashboardContainer>
            <TimeLine />
            <OrderInfoProvider>
                <Container>
                    <HallmapTables
                        hallmapId="hallmap"
                        hallmapContainerId="hallmap-container"
                    />

                    <OrderInfoPanel />
                    <Guests />
                </Container>
                <Booking />
            </OrderInfoProvider>
        </DashboardContainer>
    );
}