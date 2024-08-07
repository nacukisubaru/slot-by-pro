
import { LabelText } from "shared/ui/label";
import { Container } from "../styles";
import { SlotsList } from "./slotsList";
import { withPreloader } from "shared/ui/spinner";
import { useAppSelector } from "shared/lib/store";
import { selectBookingSlotsError, selectBookingSlotsLoader } from "entities/toolbar/timeslots";

const SlotsListEnchanced = withPreloader(SlotsList);
export const Slots = () => {
    const isLoading = useAppSelector(selectBookingSlotsLoader);
    const error = useAppSelector(selectBookingSlotsError);

    return (
        <Container>
            <LabelText>Доступные слоты</LabelText>
            <SlotsListEnchanced isLoading={isLoading} error={error} />
        </Container>
    );
}