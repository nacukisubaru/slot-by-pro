import { DashboardContainer } from "widgets/dashboardContainer";
import { HallmapTables } from "widgets/hallmapTables";
import { TimeLine } from "widgets/hallmapToolbar";

export const HomePage = () => {

    return (
        <DashboardContainer>
            <TimeLine />
            <HallmapTables />
        </DashboardContainer>
    );
}