import { BasicCard } from "shared/ui/cards/basicCard";
import { HallmapTables } from "widgets/hallmapTables";
import { FlexContainer } from "./styles";
import { BookingPanel } from "./bookingPanel";
import { ResourcesPanel } from "features/booking/resourcesPanel";
import { useCard } from "shared/lib/basicCard";
import { PersonList, PersonProvider } from "entities/person";

export const BookingContent = () => {
    const { isCardVisible } = useCard();
    return (
        <PersonProvider>
            <BasicCard show={isCardVisible} variant={"secondary"} >
                <PersonList />
            </BasicCard>

            <FlexContainer $show={!isCardVisible}>
                <ResourcesPanel />
                <HallmapTables
                    hallmapId="hallmap-modal"
                    hallmapContainerId="hallmap-modal-container"
                    mode="select"
                />
            </FlexContainer>
            <BookingPanel />
        </PersonProvider>
    );
}