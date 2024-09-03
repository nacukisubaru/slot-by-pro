import { PaginationFilterProvider } from "shared/ui/pagination";
import { DashboardContainer } from "widgets/dashboardContainer";
import { PersonFilterPanel } from "widgets/personFilterPanel/ui/personFilterPanel";

export const PersonList = () => {
    return (
        <DashboardContainer>
            <PaginationFilterProvider
                //fetchData={getWaitingOrders as AsyncThunk<any, any, any>}
            >
                <PersonFilterPanel />
            </PaginationFilterProvider>
        </DashboardContainer>
    );
}