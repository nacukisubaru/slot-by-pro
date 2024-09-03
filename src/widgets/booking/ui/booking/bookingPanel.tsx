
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
import { Checkbox } from 'shared/ui/checkbox';
import { Typography } from 'shared/ui/typography';
import { FC } from 'react';
import { BookingProps } from '../types';

export const BookingPanel: FC<BookingProps> = props => {
	return (
		<Panel height={'97vh'}>
			<Header />
			<BookingSlotsProvider>
				<ClientFormProvider>
					<Content>
						<BookingDateTime />
						<BookingSlots />
						<BookingForm />
						<BookingClientForm />
						<Checkbox>
							<Typography>Ручное бронирование</Typography>
						</Checkbox>
					</Content>
					<Footer {...props} />
				</ClientFormProvider>
			</BookingSlotsProvider>
		</Panel>
	);
};
