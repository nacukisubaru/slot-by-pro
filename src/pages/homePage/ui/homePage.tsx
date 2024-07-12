import { Guests } from "features/hallmapToolbar/guests";
import { DashboardContainer } from "widgets/dashboardContainer";
import { HallmapTables } from "widgets/hallmapTables";
import { TimeLine } from "widgets/hallmapToolbar";
import { Container } from "./styles";
import { OrderInfo } from "features/orderInfo";


export const HomePage = () => {

    return (
        <DashboardContainer>
            <TimeLine />
            <Container>
                <HallmapTables />
                <OrderInfo />
                <Guests />
            </Container>
        </DashboardContainer>
    );
}