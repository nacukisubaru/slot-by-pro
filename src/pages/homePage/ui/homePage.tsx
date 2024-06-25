import { DashboardContainer } from "widgets/dashboardContainer";
import { TimeLine } from "widgets/hallmapToolbar";

export const HomePage = () => {
    return (
        <DashboardContainer>
            <TimeLine />
        </DashboardContainer>
    );
}