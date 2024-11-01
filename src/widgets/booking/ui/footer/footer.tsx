import { Container } from './styles';
import { useAppSelector } from 'shared/lib/store';
import {
	selectBookingApplicationMod,
	selectBookingThreadMod,
	selectOrderBookingData,
	selectOrderDetail,
	useOrderState,
} from 'entities/orders';
import { FC, useCallback, useEffect, useMemo } from 'react';
import { BookingProps } from '../types';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { Confirm } from 'shared/ui/confirm';
import { ModalNotification, ModalProvider } from 'shared/ui/modal';
import { useBookingEffects } from 'widgets/booking/lib/hooks/useBookingEffects';
import { useClientForm } from 'features/booking/BookingClientForm';
import { OrderDetailWaitingConfirm } from 'widgets/orderDetail/ui/buttons/orderDetailWaitingConfirm';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { OrderDetailRemoveConfirm } from 'widgets/orderDetail/ui/buttons/orderDetailRemoveConfirm';
import { selectHallmapSelectedTables } from 'entities/hallmap';
import { useBookingReadyCheck } from 'widgets/booking/lib/hooks/useBookingReadyCheck';
import { useBookingSlots, useBookingTimeExpired } from 'features/booking/slots';
import { selectDisableBookingTime } from 'entities/toolbar/timeslots';

const ActionButtonWithFeedback = withAsyncActionFeedback(ButtonContained, true);

interface FooterProps extends BookingProps {
	toProhibitClose: (isClose?: boolean) => void;
}

export const Footer: FC<FooterProps> = ({
	toProhibitClose,
}) => {
	const bookingData = useAppSelector(selectOrderBookingData);
	const bookingThreadMod = useAppSelector(selectBookingThreadMod);
	const orderDetail = useAppSelector(selectOrderDetail);
	const selectedResources = useAppSelector(selectHallmapSelectedTables);
	const { isWaitingList } = useOrderState(orderDetail);
	const applicationMod = useAppSelector(selectBookingApplicationMod);

	const {
		isDisabledBooking,
		isShowConfirm,
		saveOrderOrBook,
		saveOrderOrBooking,
		hideConfirm,
		addToWaitingList,
		removeFromWaitingList,
		successClose,
		getWaitingOrdersList,
		bookingError,
		clearError,
	} = useBookingEffects(toProhibitClose);

	const { bookingBtnIsActive } = useClientForm();

	const waitingListOnSuccess = () => {
		successClose();
		getWaitingOrdersList();
	};

	const { readyBookingCheck, requireBook } = useBookingReadyCheck();
	const { isBookingTimeExpired } = useBookingTimeExpired();
	const disableBookingTime = useAppSelector(selectDisableBookingTime);
	const { currentActive } = useBookingSlots();

	const checkDisabledBookingTime = useCallback(() => {
		let isDisabled = disableBookingTime && currentActive &&
		disableBookingTime.date !== currentActive;

		if (isDisabled && selectedResources.length) {
			return false;
		} else if (disableBookingTime || !selectedResources.length) {
			return true;
		}
		
	}, [
		disableBookingTime,
		currentActive,
		selectedResources
	]);

	const buttonDisabled = useMemo(() => {
		if (applicationMod) {
			return false;
		}

		if (bookingData.id && bookingBtnIsActive) {
			return true
		}

		if (isDisabledBooking) {
			return true
		}

		if (isBookingTimeExpired()) {
			return true;
		}

		checkDisabledBookingTime();
	}, [
		bookingBtnIsActive,
		bookingData,
		isDisabledBooking,
		selectedResources,
		applicationMod,
		checkDisabledBookingTime,
	]);

	const nameForBookingBtn = useMemo(() => {
		if (applicationMod) {
			return 'Сохранить заявку';
		}

		if (bookingData.id) {
			if (readyBookingCheck()) {
				if (isWaitingList) {
					return 'Создать бронирование';
				}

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
	}, [
		bookingData,
		bookingThreadMod,
		isWaitingList,
		applicationMod,
		readyBookingCheck,
	]);

	return (
		<Container>
			<ActionButtonWithFeedback
				disabled={buttonDisabled}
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
			{!isWaitingList && (
				<ModalProvider>
					<OrderDetailWaitingConfirm
						dispatchToWaitingList={addToWaitingList}
						onSuccessFetchData={waitingListOnSuccess}
						person={bookingData?.person}
					/>
				</ModalProvider>
			)}
			{isWaitingList && requireBook && (
				<ButtonText
					color="main"
					isFullWidth={true}
					onClick={successClose}
				>
					Оставить в листе ожидания
				</ButtonText>
			)}
			{isWaitingList && (
				<ModalProvider>
					<OrderDetailRemoveConfirm
						removeFromWaitingList={removeFromWaitingList}
						onSuccessFetchData={waitingListOnSuccess}
					/>
				</ModalProvider>
			)}
		</Container>
	);
};
