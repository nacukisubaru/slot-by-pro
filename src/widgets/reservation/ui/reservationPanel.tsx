import { BookingInfo } from "features/reservationPanel/bookingInfo";
import { ClientInfo } from "features/reservationPanel/clientInfo";
import { SelectDateTime } from "features/reservationPanel/selectdateTime";
import { Slots } from "features/reservationPanel/slots";
import { CloseIconButton } from "shared/ui/buttons/iconButtons/closeButton";
import { Flex } from "shared/ui/flex";
import { useModal } from "shared/ui/modal";
import { Panel } from "shared/ui/panel";
import { Content } from "./styles";

export const ReservationPanel = () => {
    const {closeModal} = useModal();
    return (
        <Panel>
            <Flex $justify="flex-end">
                <CloseIconButton onClick={closeModal} />
            </Flex>
            <Content>
                <SelectDateTime />
                <Slots 
                    slots={[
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
                    ]} 
                />
                <BookingInfo />
                <ClientInfo />
            </Content>
        </Panel>
    );
}