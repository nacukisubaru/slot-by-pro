import { ButtonText } from 'shared/ui/buttons/buttonText';
import { PayloadAction } from '@reduxjs/toolkit';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { FC } from 'react';

import { useModal } from 'shared/lib/modal';
import { Confirm } from 'shared/ui/confirm';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';

import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { getOrdersByDateTime, Order, useOrderInfo } from 'entities/orders';

import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { Filters } from 'shared/lib/pagination';

const ActionButtonTextWithFeedback = withAsyncActionFeedback(ButtonContained);

interface OrderDetailCancelConfirmProps {
	cancelBook: () => Promise<PayloadAction<unknown> | void>;
	onSuccessFetchData?: (filtersParam?: Filters) => void;
	order: Order;
}

export const OrderDetailCancelConfirm: FC<OrderDetailCancelConfirmProps> = ({
	cancelBook,
	onSuccessFetchData,
	order,
}) => {
	const { openModal, closeModal } = useModal();
	const dispatch = useAppDispatch();
	const { close } = useOrderInfo();
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);

	const handleSuccess = async () => {
		await close();
		if (selectedTimeslot) {
			dispatch(
				getOrdersByDateTime({
					status: 'appointed',
					dt_start: selectedTimeslot.dt_start,
				}),
			);
		}
		closeModal();
		onSuccessFetchData?.();
	};

	const handleClick = async () => {
		return cancelBook();
	};

	return (
		<>
			<Confirm
				title={'Вы действительно хотите отменить бронирование?'}
				confirmButton={
					<ActionButtonTextWithFeedback
						onClick={handleClick}
						onSuccess={handleSuccess}
						successToastLabel={`Бронирование для гостя ${order?.person?.name} отменено!`}
					>
						Да, отменить
					</ActionButtonTextWithFeedback>
				}
				cancelButtonLabel="Нет, оставить"
			/>
			<ButtonText color="danger" isFullWidth={true} onClick={openModal}>
				Отменить бронь
			</ButtonText>
		</>
	);
};
