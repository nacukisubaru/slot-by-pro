import { getPersons } from "entities/person";
import { PersonTableList } from "features/personTableList";
import { PaginationFilterProvider } from "shared/ui/pagination";
import { DashboardContainer } from "widgets/dashboardContainer";
import { PersonFilterPanel } from "widgets/personFilterPanel";
import { Margin } from "./styles";

export const PersonList = () => {
    return (
        <DashboardContainer>
            <PaginationFilterProvider
                fetchData={getPersons}
            >
                <PersonFilterPanel />
                <Margin>
                    <PersonTableList />
                </Margin>
            </PaginationFilterProvider>
        </DashboardContainer>
    );
}