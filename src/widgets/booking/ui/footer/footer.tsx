import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { ButtonOutlined } from 'shared/ui/buttons/buttonOutlined';
import { Container } from './styles';
import {
	selectHallmapSelectedTables,
	selectisConflict,
} from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	editBooking,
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

export const Footer: FC<BookingProps> = ({ fetchDataAfterBooking }) => {
	const isConflict = useAppSelector(selectisConflict);
	const bookingData = useAppSelector(selectOrderBookingData);
	const { currentActive } = useBookingSlots();
	const dispatch = useAppDispatch();
	const [isDisabled, setDisable] = useState(false);
	const { formMethods } = useClientForm();
	const [isNewBooking, setIsNewBooking] = useState(true);
	const order = useAppSelector(selectOrderDetail);
	const selectedResources = useAppSelector(selectHallmapSelectedTables);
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

	const book = async () => {
		const isValid = await formMethods.trigger(['phone', 'name']);
		if (isValid) {
			if (isNewBooking) {
				await dispatch(toBook(bookingData));
			} else {
				await dispatch(editBooking(bookingData));
			}
			if (pathname === '/waiting-list') {
				fetchDataAfterBooking?.();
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
			<ButtonContained disabled={isDisabled} onClick={book}>
				Забронировать
			</ButtonContained>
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
