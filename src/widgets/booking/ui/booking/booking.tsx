
import { Modal } from "shared/ui/modal";
import { BasicCard } from "shared/ui/cards/basicCard";
import { HallmapTables } from "widgets/hallmapTables";
import { FlexContainer, GridContainer } from "./styles";
import { BookingPanel } from "./bookingPanel";
import { ResourcesPanel } from "features/booking/resourcesPanel";

export const Booking = () => {
    return (
        <Modal>
            <BasicCard isRoundedCorners={false} variant={"secondary"}>
                <GridContainer>
                    <FlexContainer>
                        <ResourcesPanel />
                        <HallmapTables 
                            hallmapId="hallmap-modal" 
                            hallmapContainerId="hallmap-modal-container" 
                            mode="select"
                        />
                    </FlexContainer>
                    <BookingPanel />
                </GridContainer>
            </BasicCard>
        </Modal>
    );
}