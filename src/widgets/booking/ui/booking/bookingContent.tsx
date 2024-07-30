import { BasicCard } from "shared/ui/cards/basicCard";
import { HallmapTables } from "widgets/hallmapTables";
import { FlexContainer } from "./styles";
import { BookingPanel } from "./bookingPanel";
import { ResourcesPanel } from "features/booking/resourcesPanel";
import { useCard } from "shared/lib/basicCard";

export const BookingContent = () => {
    const { isCardVisible } = useCard();
    return (
        <>
            <BasicCard show={isCardVisible}>test</BasicCard>
            <FlexContainer $show={!isCardVisible}>
                <ResourcesPanel />
                <HallmapTables
                    hallmapId="hallmap-modal"
                    hallmapContainerId="hallmap-modal-container"
                    mode="select"
                />
            </FlexContainer>
            <BookingPanel />
        </>
    );
}