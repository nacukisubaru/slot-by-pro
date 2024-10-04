import { Container } from './styles';
import { useAppSelector } from 'shared/lib/store';
import { selectOrderBookingData, selectOrderDetail } from 'entities/orders';
import { FC } from 'react';
import { useLocation } from 'react-router-dom';
import { BookingProps } from '../types';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { Confirm } from 'shared/ui/confirm';
import { ModalProvider } from 'shared/ui/modal';
import { useBookingEffects } from 'widgets/booking/lib/hooks/useBookingEffects';
import { useClientForm } from 'features/booking/BookingClientForm';

//TODO any исправить
const ActionButtonWithFeedback = withAsyncActionFeedback(ButtonContained, true);
const WaitingListButtonWithFeedback = withAsyncActionFeedback(
	ButtonText as any,
);

interface FooterProps extends BookingProps {
	toProhibitClose: (isClose?: boolean) => void;
}

export const Footer: FC<FooterProps> = ({
	fetchDataAfterBooking,
	toProhibitClose,
}) => {
	const bookingData = useAppSelector(selectOrderBookingData);
	const order = useAppSelector(selectOrderDetail);
	const { pathname } = useLocation();

	const {
		isDisabledBooking,
		isShowConfirm,
		saveOrderOrBook,
		saveOrderOrBooking,
		hideConfirm,
		addToWaitingList,
		successClose,
		getWaitingOrdersList,
	} = useBookingEffects(toProhibitClose, fetchDataAfterBooking);

	const { bookingBtnIsActive } = useClientForm();

	const waitingListOnSuccess = () => {
		successClose();
		getWaitingOrdersList();
	};

	return (
		<Container>
			<ActionButtonWithFeedback
				disabled={
					bookingData.id ? bookingBtnIsActive : isDisabledBooking
				}
				onClick={saveOrderOrBook}
			>
				{bookingData.id ? 'Сохранить изменения' : 'Забронировать'}
			</ActionButtonWithFeedback>

			{bookingData.id && isShowConfirm && (
				<ModalProvider openByDefault={true}>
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

			<WaitingListButtonWithFeedback
				color={'main'}
				onClick={addToWaitingList}
				hideButton={
					pathname === '/waiting-list' && order ? true : false
				}
				onSuccess={waitingListOnSuccess}
			>
				В лист ожидания
			</WaitingListButtonWithFeedback>
		</Container>
	);
};
