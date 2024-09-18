import { ButtonOutlined } from 'shared/ui/buttons/buttonOutlined';
import { Container } from './styles';
import {
	selectHallmapSelectedTables,
	selectisConflict,
} from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	editBooking,
	getOrdersByDateTime,
	getWaitingOrders,
	selectOrderBookingData,
	selectOrderDetail,
	toBook,
	toWaitingList,
	updateBookingId,
} from 'entities/orders';
import { FC, useEffect, useState } from 'react';
import { useBookingSlots } from 'features/booking/slots';
import { useClientForm } from 'features/booking/BookingClientForm';
import { getDateRangeFromToday } from 'shared/lib/datepicker';
import { useLocation } from 'react-router-dom';
import { BookingProps } from '../types';
import { CustomError } from 'shared/api';
import { isRejectedWithValue } from '@reduxjs/toolkit';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { selectGuestsTab } from 'entities/toolbar/guests';

const ActionButtonWithFeedback = withAsyncActionFeedback(ButtonContained);

export const Footer: FC<BookingProps> = ({ fetchDataAfterBooking }) => {
	const isConflict = useAppSelector(selectisConflict);
	const bookingData = useAppSelector(selectOrderBookingData);
	const selectedResources = useAppSelector(selectHallmapSelectedTables);
	const order = useAppSelector(selectOrderDetail);
	const currentTab = useAppSelector(selectGuestsTab);
	const dispatch = useAppDispatch();

	const [isDisabled, setDisable] = useState(false);
	const [isNewBooking, setIsNewBooking] = useState(true);

	const { currentActive } = useBookingSlots();
	const { formMethods } = useClientForm();

	const { pathname } = useLocation();

	const getWaitingOrdersList = () => {
		const [start, end] = getDateRangeFromToday();
		dispatch(
			getWaitingOrders({
				dt_start__gte: start.toISOString(),
				dt_end__lte: end.toISOString(),
			}),
		);
	};

	const book = async (): Promise<CustomError | void> => {
		const isValid = await formMethods.trigger(['phone', 'name']);
		if (isValid) {
			let res;
			if (isNewBooking) {
				res = await dispatch(toBook(bookingData));
			} else {
				res = await dispatch(editBooking(bookingData));
			}

			if (pathname === '/waiting-list') {
				fetchDataAfterBooking?.();
			}

			if (pathname === '/' && currentTab === 'Ожидание') {
				dispatch(
					getOrdersByDateTime({ 
						dt_start: bookingData.dt_start, 
						status: 'appointed' 
					}),
				);
			}

			if (isRejectedWithValue(res)) {
				const errorPayload = res.payload as CustomError;
				return errorPayload;
			}
		}
	};

	const addToWaitingList = () => {
		if (order?.id) {
			dispatch(toWaitingList({ id: order?.id }));
			getWaitingOrdersList();
		}
	};

	useEffect(() => {
		if (isConflict || !currentActive || !selectedResources.length) {
			setDisable(true);
		} else {
			setDisable(false);
		}
	}, [isConflict, currentActive, selectedResources]);

	useEffect(() => {
		if (order) {
			setIsNewBooking(false);
			dispatch(updateBookingId({ id: order.id }));
		}
	}, [order, dispatch]);

	return (
		<Container>
			<ActionButtonWithFeedback disabled={isDisabled} onClick={book}>
				Забронировать
			</ActionButtonWithFeedback>
			<ButtonOutlined
				color={'main'}
				onClick={addToWaitingList}
				hideButton={
					pathname === '/waiting-list' && order ? true : false
				}
			>
				В лист ожидания
			</ButtonOutlined>
		</Container>
	);
};
