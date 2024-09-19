import { Flex } from 'shared/ui/flex';
import { FC, Fragment, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import {
	getOrdersByDateTime,
	getWaitingOrders,
	Status,
	toCancelBooking,
	toEndVisitOrder,
	toStartVisitForOrder,
	toWaitingList,
	useOrderInfo,
} from 'entities/orders';
import { ButtonContainer, Padding } from './styles';
import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { getDateRangeFromToday } from 'shared/lib/datepicker';
import { OrderDetailButtonsProps } from './types';
import { useModal } from 'shared/lib/modal';
import { isRejectedWithValue } from '@reduxjs/toolkit';
import { CustomError } from 'shared/api';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { OrdersByDateTimeParams } from 'entities/orders';
import { OrderDetailCancelConfirm } from './orderDetailCancelConfirm';
import { ModalProvider } from 'shared/ui/modal';

const ActionButtonContainedWithFeedback =
	withAsyncActionFeedback(ButtonContained);
//TO DO доделать и исправить типизацию по компоненту
const ActionButtonTextWithFeedback = withAsyncActionFeedback(ButtonText as any);

export const OrderDetailButtons: FC<OrderDetailButtonsProps> = ({
	order,
	goToBookingBtn = false,
	fetchData,
}) => {
	const [nameButton, setNameButton] = useState('');
	const dispatch = useAppDispatch();
	const { selectedId, close } = useOrderInfo();
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const { openModal } = useModal();

	useEffect(() => {
		if (order?.status === 'visit_started') {
			setNameButton('Гости ушли');
		} else {
			setNameButton('Гости пришли');
		}

		if (goToBookingBtn) {
			setNameButton('Перейти в бронирование');
		}
	}, [order, goToBookingBtn]);

	const accomodateGuest = async () => {
		if (selectedId) {
			return await dispatch(toStartVisitForOrder({ id: selectedId }));
		}
	};

	const seeOffGuest = async () => {
		if (selectedId) {
			return await dispatch(toEndVisitOrder({ id: selectedId }));
		}
	};

	const closeAndGetList = (status: Status = 'appointed') => {
		close();
		if (selectedTimeslot) {
			const params: OrdersByDateTimeParams = {
				status,
			};

			if (status !== 'visit_started') {
				params.dt_start = selectedTimeslot.dt_start;
			}

			dispatch(getOrdersByDateTime(params));
		}
	};

	const getDateParams = () => {
		const [todayStart, todayEnd] = getDateRangeFromToday(true);
		return {
			dt_start__gte: todayStart.toISOString(),
			dt_end__lte: todayEnd.toISOString(),
			page: 1,
		};
	};

	const dispatchToWaitingList = async () => {
		const actionResult = await dispatch(toWaitingList({ id: selectedId }));
		if (isRejectedWithValue(actionResult)) {
			return actionResult.payload;
		}
		closeAndGetList();
		dispatch(getWaitingOrders(getDateParams()));
	};

	const toBooking = () => {
		openModal();
	};

	const cancelBook = async () => {
		const actionResult = await dispatch(
			toCancelBooking({ id: selectedId }),
		);
		if (isRejectedWithValue(actionResult)) {
			return actionResult.payload;
		}

		closeAndGetList();
		if (fetchData) {
			fetchData();
		}
	};

	const handleActionButton = async (): Promise<CustomError | void> => {
		if (goToBookingBtn) {
			toBooking();
			return;
		}

		let actionResult;

		if (order?.status === 'visit_started') {
			actionResult = await seeOffGuest();
		} else {
			actionResult = await accomodateGuest();
		}

		if (isRejectedWithValue(actionResult)) {
			return actionResult.payload;
		}

		if (order?.status === 'visit_started') {
			closeAndGetList('visit_started');
		} else {
			close();
		}
	};

	return (
		<Fragment>
			{order && (
				<Padding>
					<ButtonContainer>
						<ActionButtonContainedWithFeedback
							isFullWidth={true}
							onClick={handleActionButton}
						>
							{nameButton}
						</ActionButtonContainedWithFeedback>
					</ButtonContainer>
					{order.status !== 'visit_started' && (
						<Flex $justify="space-between">
							<ModalProvider>
								<OrderDetailCancelConfirm
									cancelBook={cancelBook}
								/>
							</ModalProvider>
							{order?.status &&
								order?.status !== 'waiting_list' && (
									<ActionButtonTextWithFeedback
										color="main"
										isFullWidth={true}
										onClick={dispatchToWaitingList}
									>
										В лист ожидания
									</ActionButtonTextWithFeedback>
								)}
						</Flex>
					)}
				</Padding>
			)}
		</Fragment>
	);
};
