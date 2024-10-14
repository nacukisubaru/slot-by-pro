import { Container } from './styles';
import { useAppSelector } from 'shared/lib/store';
import {
	selectBookingThreadMod,
	selectOrderBookingData,
} from 'entities/orders';
import { FC } from 'react';
import { BookingProps } from '../types';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { Confirm } from 'shared/ui/confirm';
import { ModalProvider } from 'shared/ui/modal';
import { useBookingEffects } from 'widgets/booking/lib/hooks/useBookingEffects';
import { useClientForm } from 'features/booking/BookingClientForm';

const ActionButtonWithFeedback = withAsyncActionFeedback(ButtonContained, true);
const WaitingListButtonWithFeedback = withAsyncActionFeedback(ButtonText);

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
	} = useBookingEffects(toProhibitClose, fetchDataAfterBooking);

	const { bookingBtnIsActive } = useClientForm();

	const waitingListOnSuccess = () => {
		successClose();
		getWaitingOrdersList();
	};

	const getNameForBookingBtn = () => {
		if (bookingData.id) {
			return 'Сохранить изменения';
		} else {
			if (bookingThreadMod) {
				return 'Разместить';
			} else {
				return 'Забронировать';
			}
		}
	};

	return (
		<Container>
			<ActionButtonWithFeedback
				disabled={
					bookingData.id ? bookingBtnIsActive : isDisabledBooking
				}
				onClick={saveOrderOrBook}
			>
				{getNameForBookingBtn()}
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
				onSuccess={waitingListOnSuccess}
			>
				В лист ожидания
			</WaitingListButtonWithFeedback>
		</Container>
	);
};
