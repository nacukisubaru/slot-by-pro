import { Guests } from "features/hallmapToolbar/guests";
import { Flex } from "shared/ui/flex";
import { DashboardContainer } from "widgets/dashboardContainer";
import { HallmapTables } from "widgets/hallmapTables";
import { TimeLine } from "widgets/hallmapToolbar";

export const HomePage = () => {

    return (
        <DashboardContainer>
            <TimeLine />
            <Flex $height="100%">
                <HallmapTables />
                <Guests />
            </Flex>
        </DashboardContainer>
    );
}