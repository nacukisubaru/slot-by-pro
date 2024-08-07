import { BookingInfo } from "features/booking/bookingInfo";
import { ClientFormProvider, ClientInfo } from "features/booking/clientInfo";
import { SelectDateTime } from "features/booking/selectdateTime";
import { BookingSlotsProvider, Slots } from "features/booking/slots";
import { Panel } from "shared/ui/panel";
import { Content } from "./styles";

import { Footer } from "../footer/footer";
import { Header } from "../header/header";
import { Checkbox } from "shared/ui/checkbox";
import { Typography } from "shared/ui/typography";


export const BookingPanel = () => {
    return (
        <Panel>
            <Header />
            <BookingSlotsProvider>
                <ClientFormProvider>
                    <Content>
                        <SelectDateTime />
                        <Slots />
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