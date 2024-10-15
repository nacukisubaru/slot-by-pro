import { BookingForm } from 'features/booking/bookingForm';
import {
	ClientFormProvider,
	BookingClientForm,
} from 'features/booking/BookingClientForm';
import { BookingDateTime } from 'features/booking/bookingDateTime';
import { BookingSlotsProvider, BookingSlots } from 'features/booking/slots';
import { Panel } from 'shared/ui/panel';
import { Content } from './styles';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { FC, useState } from 'react';
import { BookingProps } from '../types';
import { ModalProvider } from 'shared/ui/modal';
import { PersonModalCard } from 'widgets/personModalCard';
import { BookingManualOrder } from 'features/booking/bookingManualOrder';

export const BookingPanel: FC<BookingProps> = props => {
	const [prohibitToClose, setProhibitToClose] = useState(false);
	const { resetPersonAfterClose } = props;

	const toProhibitClose = (isClose: boolean = true) => {
		setProhibitToClose(isClose);
	};

	return (
		<Panel height={'97vh'} mediaHeight={false}>
			<Header prohibitToClose={prohibitToClose} />
			<BookingSlotsProvider>
				<ClientFormProvider>
					<Content>
						<BookingDateTime />
						<BookingManualOrder />
						<BookingSlots />
						<BookingForm />
						<ModalProvider>
							<BookingClientForm />
							<PersonModalCard
								hideBookingBtn={true}
								resetPersonAfterClose={resetPersonAfterClose}
								showOrderEdit={false}
							/>
						</ModalProvider>
					</Content>
					<Footer {...props} toProhibitClose={toProhibitClose} />
				</ClientFormProvider>
			</BookingSlotsProvider>
		</Panel>
	);
};
