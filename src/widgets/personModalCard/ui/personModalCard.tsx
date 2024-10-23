import {
	resetPersonDetail,
	selectPerson,
	selectPersonError,
	selectPersonLoader,
	TUpdateOrderType,
} from 'entities/person';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ModalCard } from 'shared/ui/cards/modalCard';
import { PersonModalHeader } from './personModalHeader';
import { FC, useEffect, useRef, useState } from 'react';
import {
	getOrdersByPerson,
	resetOrderVisit,
	selectOrderBookingData,
} from 'entities/orders';
import { useModal } from 'shared/lib/modal';
import { withPreloader } from 'shared/ui/spinner';
import { PersonModalCardContent } from './personModalCardContent';
import { OrderDashboard } from 'widgets/orderDashboard';
import { ModalProvider } from 'shared/ui/modal';

const PersonModalContent = withPreloader(PersonModalCardContent);

interface PersonModalCardProps {
	hideBookingBtn?: boolean;
	resetPersonAfterClose?: boolean;
	onBooking?: () => void;
	showOrderEdit?: boolean;
	updatePersonBook?: boolean;
	updateOrder?: TUpdateOrderType;
}

export const PersonModalCard: FC<PersonModalCardProps> = ({
	hideBookingBtn = false,
	resetPersonAfterClose = true,
	onBooking,
	showOrderEdit = true,
	updatePersonBook = false,
	updateOrder,
}) => {
	const person = useAppSelector(selectPerson);
	const isLoading = useAppSelector(selectPersonLoader);
	const personError = useAppSelector(selectPersonError);
	const bookingData = useAppSelector(selectOrderBookingData);

	const dispatch = useAppDispatch();
	const { closeModal } = useModal();
	const [bookingIsOpen, setBookingOpen] = useState(false);

	const personModalCardIsLoaded = useRef(false);

	useEffect(() => {
		if (person && !personModalCardIsLoaded.current) {
			dispatch(
				getOrdersByPerson({
					person: person.id,
					ordering: '-dt_start',
				}),
			);

			personModalCardIsLoaded.current = true;
		}
	}, [person, dispatch, personModalCardIsLoaded]);

	useEffect(() => {
		if (bookingData.dt_start) {
			setBookingOpen(true);
		} else if (bookingIsOpen) {
			closeModal();
			setBookingOpen(false);
		}
	}, [bookingData, bookingIsOpen, closeModal]);

	const onCloseModal = () => {
		closeModal();
		if (resetPersonAfterClose) {
			dispatch(resetPersonDetail());
		}
		dispatch(resetOrderVisit());
	};

	const bookingHanlder = () => {
		onBooking?.();
		closeModal();
	};

	return (
		<ModalCard
			headerContent={
				<PersonModalHeader
					person={person}
					updatePersonBook={updatePersonBook}
					updateOrder={updateOrder}
				/>
			}
			styles={{ width: '828px' }}
			indentsCard={false}
			onClose={onCloseModal}
		>
			<ModalProvider>
				<OrderDashboard
					marginLeft={false}
					includeOrderDetailButtons={false}
					includeCloseButtonInOrderDetail={false}
					includeContactInfo={false}
					maxHeightOrderDetail={'80vh'}
					placeholder="Нажмите на визит который вас интересует,
						чтобы вы смогли увидеть полную информацию"
					orderIsVisit={true}
					fetchDataAfterBooking={false}
					softDesign={true}
					includePenButtonInOrderDetail={showOrderEdit}
				>
					<PersonModalContent
						isLoading={isLoading}
						person={person}
						onCloseModal={onCloseModal}
						onBooking={onBooking && bookingHanlder}
						error={personError}
						hideBookingBtn={hideBookingBtn}
						showOrderEdit={showOrderEdit}
					/>
				</OrderDashboard>
			</ModalProvider>
		</ModalCard>
	);
};
