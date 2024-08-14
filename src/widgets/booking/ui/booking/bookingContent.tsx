import { HallmapTables } from "widgets/hallmapTables";
import { FlexContainer } from "./styles";
import { BookingPanel } from "./bookingPanel";
import { ResourcesPanel } from "features/booking/resourcesPanel";
import { PersonBook, usePerson } from "entities/person";

export const BookingContent = () => {
    const { isOpenPersonBook } = usePerson();
    return (
        <>
            <PersonBook />
            <FlexContainer $show={!isOpenPersonBook}>
                <ResourcesPanel />
                <HallmapTables
                    hallmapId="hallmap-modal"
                    hallmapContainerId="hallmap-modal-container"
                    mode="select"
                    sendRequestToGetResources={false}
                />
            </FlexContainer>
            <BookingPanel />
        </>
    );
}