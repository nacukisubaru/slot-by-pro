import { BookingForm } from 'features/booking/bookingForm';
import {
	ClientFormProvider,
	BookingClientForm,
} from 'features/booking/BookingClientForm';
import { BookingDateTime } from 'features/booking/bookingDateTime';
import { BookingSlotsProvider, BookingSlots } from 'features/booking/slots';
import { Panel } from 'shared/ui/panel';
import { Content, MarginTop } from './styles';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { Checkbox } from 'shared/ui/checkbox';
import { Typography } from 'shared/ui/typography';
import { FC } from 'react';
import { BookingProps } from '../types';
import { updateByPass } from 'entities/orders';
import { useAppDispatch } from 'shared/lib/store';
import { ModalProvider } from 'shared/ui/modal';
import { PersonModalCard } from 'widgets/personModalCard';

export const BookingPanel: FC<BookingProps> = props => {
	const dispatch = useAppDispatch();
	const handleBookingChange = (isChecked: boolean) => {
		dispatch(updateByPass({ isByPass: isChecked }));
	};
	const { resetPersonAfterClose } = props;

	return (
		<Panel height={'97vh'}>
			<Header />
			<BookingSlotsProvider>
				<ClientFormProvider>
					<Content>
						<BookingDateTime />
						<BookingSlots />
						<BookingForm />
						<ModalProvider>
							<BookingClientForm />
							<PersonModalCard
								hideBookingBtn={true}
								resetPersonAfterClose={resetPersonAfterClose}
							/>
						</ModalProvider>
						<MarginTop>
							<Checkbox onChange={handleBookingChange}>
								<Typography>Ручное бронирование</Typography>
							</Checkbox>
						</MarginTop>
					</Content>
					<Footer {...props} />
				</ClientFormProvider>
			</BookingSlotsProvider>
		</Panel>
	);
};
