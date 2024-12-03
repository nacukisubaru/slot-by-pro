import { Container } from './styles';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	selectBookingApplicationMod,
	selectBookingThreadMod,
	selectOrderBookingData,
	selectOrderDetail,
	useOrderState,
} from 'entities/orders';
import { FC, useCallback, useMemo } from 'react';
import { BookingProps } from '../types';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ModalNotification, ModalProvider } from 'shared/ui/modal';
import { useBookingEffects } from 'widgets/booking/lib/hooks/useBookingEffects';
import { useClientForm } from 'features/booking/BookingClientForm';
import { OrderDetailWaitingConfirm } from 'widgets/orderDetail/ui/buttons/orderDetailWaitingConfirm';
import { OrderDetailRemoveConfirm } from 'widgets/orderDetail/ui/buttons/orderDetailRemoveConfirm';
import { getResourcesState, selectHallmapSelectedTables } from 'entities/hallmap';
import { useBookingReadyCheck } from 'widgets/booking/lib/hooks/useBookingReadyCheck';
import { useBookingSlots, useBookingTimeExpired } from 'features/booking/slots';
import { selectDisableBookingTime, selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { compareOrderChanges } from 'widgets/booking/lib/utils/compareOrderChanges';
import { getOrdersNext } from 'entities/orders/model/ordersThunk';

const ActionButtonWithFeedback = withAsyncActionFeedback(ButtonContained, true);

interface FooterProps extends BookingProps {
	toProhibitClose: (isClose?: boolean) => void;
}

export const Footer: FC<FooterProps> = ({ toProhibitClose }) => {
	const dispatch = useAppDispatch();
	const bookingData = useAppSelector(selectOrderBookingData);
	const bookingThreadMod = useAppSelector(selectBookingThreadMod);
	const orderDetail = useAppSelector(selectOrderDetail);
	const selectedResources = useAppSelector(selectHallmapSelectedTables);
	const { isWaitingList } = useOrderState(orderDetail);
	const applicationMod = useAppSelector(selectBookingApplicationMod);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);

	const {
		isDisabledBooking,
		saveOrderOrBook,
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
		dispatch(getOrdersNext({}));
		getWaitingOrdersList();
		if (selectedTimeslot) {
			dispatch(
				getResourcesState({
					dt_requested: selectedTimeslot.dt_start,
				}),
			);
		}
	};

	const { readyBookingCheck, resourcesCompare } = useBookingReadyCheck();
	const { isBookingTimeExpired } = useBookingTimeExpired();
	const disableBookingTime = useAppSelector(selectDisableBookingTime);
	const { currentActive } = useBookingSlots();

	const checkDisabledBookingTime = useCallback(() => {
		const isDisabled =
			disableBookingTime &&
			currentActive &&
			disableBookingTime.date !== currentActive;

		if (isDisabled && selectedResources.length) {
			return false;
		} else if (disableBookingTime || !selectedResources.length) {
			return true;
		}
	}, [disableBookingTime, currentActive, selectedResources]);

	const buttonDisabled = useMemo(() => {
		if (applicationMod) {
			if (compareOrderChanges(orderDetail, bookingData)) {
				return true;
			}
			return false;
		}

		if (bookingData.id && bookingBtnIsActive) {
			return true;
		}

		if (isDisabledBooking) {
			return true;
		}

		if (isBookingTimeExpired()) {
			return true;
		}

		if (
			!applicationMod &&
			compareOrderChanges(orderDetail, bookingData) &&
			resourcesCompare && !isWaitingList
		) {
			return true;
		}

		checkDisabledBookingTime();
	}, [
		bookingBtnIsActive,
		bookingData,
		isDisabledBooking,
		applicationMod,
		checkDisabledBookingTime,
		isBookingTimeExpired,
		orderDetail,
		resourcesCompare,
		isWaitingList
	]);

	const nameForBookingBtn = useMemo(() => {
		if (applicationMod) {
			if (bookingData.id) {
				return 'Сохранить изменения';
			}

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
			{isWaitingList && (
				<ModalProvider>
					<OrderDetailRemoveConfirm
						removeFromWaitingList={removeFromWaitingList}
						onSuccessFetchData={waitingListOnSuccess}
						person={bookingData?.person}
					/>
				</ModalProvider>
			)}
		</Container>
	);
};
