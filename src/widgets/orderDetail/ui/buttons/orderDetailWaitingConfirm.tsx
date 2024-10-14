import { ButtonText } from 'shared/ui/buttons/buttonText';
import { PayloadAction } from '@reduxjs/toolkit';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { FC } from 'react';

import { useModal } from 'shared/lib/modal';
import { Confirm } from 'shared/ui/confirm';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';

import { useAppDispatch } from 'shared/lib/store';
import { getWaitingOrders, Order, useOrderInfo } from 'entities/orders';

import { Filters } from 'shared/lib/pagination';
import { getDateRangeFromToday } from 'shared/lib/datepicker';

const ActionButtonTextWithFeedback = withAsyncActionFeedback(ButtonContained);

interface OrderDetailWaitingConfirmProps {
	dispatchToWaitingList: () => Promise<PayloadAction<unknown> | void>;
	onSuccessFetchData?: (filtersParam?: Filters) => void;
	personName: string;
}

export const OrderDetailWaitingConfirm: FC<OrderDetailWaitingConfirmProps> = ({
	dispatchToWaitingList,
	onSuccessFetchData,
	personName,
}) => {
	const { openModal, closeModal } = useModal();
	const dispatch = useAppDispatch();
	const { close } = useOrderInfo();

	const getDateParams = () => {
		const [todayStart, todayEnd] = getDateRangeFromToday(true);
		return {
			dt_start__gte: todayStart.toISOString(),
			dt_end__lte: todayEnd.toISOString(),
			page: 1,
		};
	};

	const handleSuccess = async () => {
		await close();
		dispatch(getWaitingOrders(getDateParams()));
		closeModal();
		onSuccessFetchData?.();
	};

	const handleClick = async () => {
		return dispatchToWaitingList();
	};

	return (
		<>
			<Confirm
				title={'Перенести бронирование в лист ожидания?'}
				confirmButton={
					<ActionButtonTextWithFeedback
						onClick={handleClick}
						onSuccess={handleSuccess}
						successToastLabel={`Бронирование для гостя ${personName} перенесено в лист ожидания!`}
					>
						Да, перенести
					</ActionButtonTextWithFeedback>
				}
				cancelButtonLabel="Нет, оставить бронирование"
			/>
			<ButtonText color="main" isFullWidth={true} onClick={openModal}>
				В лист ожидания
			</ButtonText>
		</>
	);
};
