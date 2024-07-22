import { SelectDateTime } from "features/reservationPanel/selectdateTime";
import { Panel } from "shared/ui/panel";
import { SelectTag } from "shared/ui/select/selectTag";
import { SelectValue } from "shared/ui/select/selectValue";

export const ReservationPanel = () => {
    return (
        <Panel>
            <SelectDateTime />
            <SelectTag />
        </Panel>
    );
}