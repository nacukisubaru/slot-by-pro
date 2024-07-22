import { SelectDateTime } from "features/reservationPanel/selectdateTime";
import { Slots } from "features/reservationPanel/slots";
import { Panel } from "shared/ui/panel";
import { SelectTag } from "shared/ui/select/selectTag";

export const ReservationPanel = () => {
    return (
        <Panel>
            <SelectDateTime />
            <SelectTag />
            <Slots slots={[
                {
                    dt_start: '2024-06-14T12:00:00Z',
                    dt_end: "",
                    max_capacity: 0,
                    max_excess: 0,
                    booked: 0,
                    vacancies: 0,
                    is_overbooked: false
                },
                {
                    dt_start: '2024-06-14T12:15:00Z',
                    dt_end: "",
                    max_capacity: 0,
                    max_excess: 0,
                    booked: 0,
                    vacancies: 0,
                    is_overbooked: false
                },
                {
                    dt_start: '2024-06-14T13:00:00Z',
                    dt_end: "",
                    max_capacity: 0,
                    max_excess: 0,
                    booked: 0,
                    vacancies: 0,
                    is_overbooked: false
                },
                {
                    dt_start: '2024-06-14T12:00:00Z',
                    dt_end: "",
                    max_capacity: 0,
                    max_excess: 0,
                    booked: 0,
                    vacancies: 0,
                    is_overbooked: false
                },
                {
                    dt_start: '2024-06-14T12:15:00Z',
                    dt_end: "",
                    max_capacity: 0,
                    max_excess: 0,
                    booked: 0,
                    vacancies: 0,
                    is_overbooked: false
                },
                {
                    dt_start: '2024-06-14T13:00:00Z',
                    dt_end: "",
                    max_capacity: 0,
                    max_excess: 0,
                    booked: 0,
                    vacancies: 0,
                    is_overbooked: false
                }
            ]} />
        </Panel>
    );
}