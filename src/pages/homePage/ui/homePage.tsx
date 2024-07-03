import { GuestsPanel } from "entities/toolbar/guests";
import { Flex } from "shared/ui/flex";
import { DashboardContainer } from "widgets/dashboardContainer";
import { HallmapTables } from "widgets/hallmapTables";
import { TimeLine } from "widgets/hallmapToolbar";

export const HomePage = () => {

    return (
        <DashboardContainer>
            <TimeLine />
            <Flex>
                <HallmapTables />
                <GuestsPanel />
            </Flex>
        </DashboardContainer>
    );
}