import { BookingInfo } from "features/booking/bookingInfo";
import { ClientFormProvider, ClientInfo } from "features/booking/clientInfo";
import { SelectDateTime } from "features/booking/selectdateTime";
import { BookingSlotsProvider, BookingSlots } from "features/booking/slots";
import { Panel } from "shared/ui/panel";
import { Content } from "./styles";

import { Footer } from "../footer/footer";
import { Header } from "../header/header";
import { Checkbox } from "shared/ui/checkbox";
import { Typography } from "shared/ui/typography";


export const BookingPanel = () => {
    return (
        <Panel height={"97vh"}>
            <Header />
            <BookingSlotsProvider>
                <ClientFormProvider>
                    <Content>
                        <SelectDateTime />
                        <BookingSlots />
                        <BookingInfo />
                        <ClientInfo />
                        <Checkbox>
                            <Typography>Ручное бронирование</Typography>
                        </Checkbox>
                    </Content>
                    <Footer />
                </ClientFormProvider>
            </BookingSlotsProvider>
        </Panel>
    );
}