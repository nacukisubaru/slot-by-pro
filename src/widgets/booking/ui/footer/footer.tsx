import { Container } from './styles';
import { useAppSelector } from 'shared/lib/store';
import {
	compareOrderChanges,
	selectBookingApplicationMod,
	selectBookingThreadMod,
	selectOrderBookingData,
	selectOrderDetail,
	useOrderState,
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
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { OrderDetailRemoveConfirm } from 'widgets/orderDetail/ui/buttons/orderDetailRemoveConfirm';
import { selectHallmapSelectedTables } from 'entities/hallmap';
import { isArrayEquals } from 'shared/lib/core';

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
	const { isWaitingList, isVisitProgress } = useOrderState(orderDetail);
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
		prevBookingData,
	} = useBookingEffects(toProhibitClose);

	const { bookingBtnIsActive } = useClientForm();

	const waitingListOnSuccess = () => {
		successClose();
		getWaitingOrdersList();
	};

	const requireBook =
		(prevBookingData &&
			bookingData &&
			!compareOrderChanges(prevBookingData, bookingData)) ||
		!isArrayEquals(
			selectedResources.map(table => table.id),
			orderDetail?.appointment?.resources.map(table => table.id) || [],
		);

	const buttonDisabled = useMemo(() => {
		if (applicationMod) {
			return false;
		}
		
		if (bookingData.id) {
			if (!isWaitingList) {
				if (!selectedResources.length) {
					return true;
				}
			}

			return bookingBtnIsActive;
		}

		return isDisabledBooking;
	}, [
		bookingBtnIsActive,
		bookingData,
		isDisabledBooking,
		isWaitingList,
		selectedResources,
		applicationMod,
	]);

	const nameForBookingBtn = useMemo(() => {
		if (applicationMod) {
			return 'Сохранить заявку';
		}

		if (bookingData.id) {
			if (
				(requireBook || !selectedResources.length) &&
				!isVisitProgress
			) {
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
		requireBook,
		isWaitingList,
		selectedResources,
		applicationMod,
		isVisitProgress,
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
