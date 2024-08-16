
import { DashboardContainer } from "widgets/dashboardContainer";
import { TimeLine } from "widgets/hallmapToolbar";
import { Container } from "./styles";
import { lazy } from "react";

const OrderDetail = lazy(() => import('features/orders/orderDetail').then(module => ({
    default: module.OrderDetail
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
            <Container>
                <HallmapTables
                    hallmapId="hallmap"
                    hallmapContainerId="hallmap-container"
                />
                <OrderDetail />
                <Guests />
            </Container>
        </DashboardContainer>
    );
}