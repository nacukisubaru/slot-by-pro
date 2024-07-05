import { Guests } from "features/hallmapToolbar/guests";
import { DashboardContainer } from "widgets/dashboardContainer";
import { HallmapTables } from "widgets/hallmapTables";
import { TimeLine } from "widgets/hallmapToolbar";
import { Container } from "./styles";

export const HomePage = () => {

    return (
        <DashboardContainer>
            <TimeLine />
            <Container>
                <HallmapTables />
                <Guests />
            </Container>
        </DashboardContainer>
    );
}