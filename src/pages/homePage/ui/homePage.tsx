import { DashboardContainer } from "widgets/dashboardContainer";
import { HallMap } from "widgets/hallmap";
import { TimeLine } from "widgets/hallmapToolbar";

export const HomePage = () => {

    return (
        <DashboardContainer>
            <TimeLine />
            <HallMap />
        </DashboardContainer>
    );
}