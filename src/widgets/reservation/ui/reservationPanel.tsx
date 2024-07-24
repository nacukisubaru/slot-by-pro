import { BookingInfo } from "features/reservationPanel/bookingInfo";
import { ClientInfo } from "features/reservationPanel/clientInfo";
import { SelectDateTime } from "features/reservationPanel/selectdateTime";
import { Slots } from "features/reservationPanel/slots";
import { Panel } from "shared/ui/panel";
import { Content } from "./styles";

import { Footer } from "./footer/footer";
import { Header } from "./header/header";
import { Checkbox } from "shared/ui/checkbox";

export const ReservationPanel = () => {
    return (
        <Panel>
            <Header />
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
                        dt_start: '2024-06-14T13:15:00Z',
                        dt_end: "",
                        max_capacity: 0,
                        max_excess: 0,
                        booked: 0,
                        vacancies: 0,
                        is_overbooked: false
                    },
                    {
                        dt_start: '2024-06-14T14:00:00Z',
                        dt_end: "",
                        max_capacity: 0,
                        max_excess: 0,
                        booked: 0,
                        vacancies: 0,
                        is_overbooked: false
                    },
                    {
                        dt_start: '2024-06-14T14:15:00Z',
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
                <Checkbox>Ручное бронирование</Checkbox>
            </Content>
            <Footer />
        </Panel>
    );
}