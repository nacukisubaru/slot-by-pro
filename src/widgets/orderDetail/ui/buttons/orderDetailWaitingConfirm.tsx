import { ButtonText } from 'shared/ui/buttons/buttonText';
import { PayloadAction } from '@reduxjs/toolkit';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { FC, useMemo } from 'react';

import { useModal } from 'shared/lib/modal';
import { Confirm } from 'shared/ui/confirm';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';

import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { getWaitingOrders, selectBookingApplicationMod } from 'entities/orders';

import { Filters } from 'shared/lib/pagination';
import { getDateRangeFromToday } from 'shared/lib/datepicker';

const ActionButtonTextWithFeedback = withAsyncActionFeedback(ButtonContained);

interface OrderDetailWaitingConfirmProps {
	dispatchToWaitingList: () => Promise<PayloadAction<unknown> | void>;
	onSuccessFetchData?: (filtersParam?: Filters) => void;
	personName: string;
	onClose?: () => void;
}

export const OrderDetailWaitingConfirm: FC<OrderDetailWaitingConfirmProps> = ({
	dispatchToWaitingList,
	onSuccessFetchData,
	personName,
	onClose,
}) => {
	const { openModal, closeModal } = useModal();
	const dispatch = useAppDispatch();
	const applictionMod = useAppSelector(selectBookingApplicationMod);

	const getDateParams = () => {
		const [todayStart, todayEnd] = getDateRangeFromToday(true);
		return {
			dt_start__gte: todayStart.toISOString(),
			dt_end__lte: todayEnd.toISOString(),
			page: 1,
		};
	};

	const handleSuccess = async () => {
		onClose?.();
		dispatch(getWaitingOrders(getDateParams()));
		closeModal();
		onSuccessFetchData?.();
	};

	const handleClick = async () => {
		return dispatchToWaitingList();
	};

	const buttonTextName = useMemo(() => {
		if (applictionMod) {
			return 'Перейти к бронированию';
		} else {
			return 'В лист ожидания';
		}
	}, [applictionMod]);

	const handleBtnTextClick = () => {
		if (!applictionMod) {
			openModal();
		} else {

		}
	}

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
			{!applictionMod}
			<ButtonText color="main" isFullWidth={true} onClick={handleBtnTextClick}>
				{buttonTextName}
			</ButtonText>
		</>
	);
};
