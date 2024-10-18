import { Container } from './styles';
import { useAppSelector } from 'shared/lib/store';
import {
	compareOrderChanges,
	selectBookingThreadMod,
	selectOrderBookingData,
} from 'entities/orders';
import { FC, useMemo } from 'react';
import { BookingProps } from '../types';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { Confirm } from 'shared/ui/confirm';
import { ModalNotification, ModalProvider } from 'shared/ui/modal';
import { useBookingEffects } from 'widgets/booking/lib/hooks/useBookingEffects';
import { useClientForm } from 'features/booking/BookingClientForm';
import { OrderDetailWaitingConfirm } from 'widgets/orderDetail/ui/buttons/orderDetailWaitingConfirm';

const ActionButtonWithFeedback = withAsyncActionFeedback(ButtonContained, true);

interface FooterProps extends BookingProps {
	toProhibitClose: (isClose?: boolean) => void;
}

export const Footer: FC<FooterProps> = ({
	fetchDataAfterBooking,
	toProhibitClose,
}) => {
	const bookingData = useAppSelector(selectOrderBookingData);
	const bookingThreadMod = useAppSelector(selectBookingThreadMod);

	const {
		isDisabledBooking,
		isShowConfirm,
		saveOrderOrBook,
		saveOrderOrBooking,
		hideConfirm,
		addToWaitingList,
		successClose,
		getWaitingOrdersList,
		bookingError,
		clearError,
		prevBookingData,
	} = useBookingEffects(toProhibitClose, fetchDataAfterBooking);

	const { bookingBtnIsActive } = useClientForm();

	const waitingListOnSuccess = () => {
		successClose();
		getWaitingOrdersList();
	};

	const nameForBookingBtn = useMemo(() => {
		if (bookingData.id) {
			if (
				prevBookingData &&
				bookingData &&
				!compareOrderChanges(prevBookingData, bookingData)
			) {
				return 'Изменить бронирование';
			}

			return 'Сохранить изменения';
		} else {
			if (bookingThreadMod) {
				return 'Разместить';
			} else {
				return 'Забронировать';
			}
		}
	}, [bookingData, bookingThreadMod, prevBookingData]);

	return (
		<Container>
			<ActionButtonWithFeedback
				disabled={
					bookingData.id ? bookingBtnIsActive : isDisabledBooking
				}
				onClick={saveOrderOrBook}
			>
				{nameForBookingBtn}
			</ActionButtonWithFeedback>

			{bookingData.id && isShowConfirm && (
				<ModalProvider openByDefault>
					<Confirm
						title={
							'Вы действительно хотите сохранить бронирование?'
						}
						confirmButton={
							<ActionButtonWithFeedback
								onClick={saveOrderOrBooking}
							>
								Да
							</ActionButtonWithFeedback>
						}
						canClose={false}
						onClose={hideConfirm}
					/>
				</ModalProvider>
			)}

			{Boolean(bookingError) && (
				<ModalProvider openByDefault>
					<ModalNotification
						title={bookingError}
						onClose={clearError}
					/>
				</ModalProvider>
			)}

			<ModalProvider>
				<OrderDetailWaitingConfirm
					dispatchToWaitingList={addToWaitingList}
					onSuccessFetchData={waitingListOnSuccess}
					personName={bookingData?.person?.name}
				/>
			</ModalProvider>
		</Container>
	);
};
