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
import { useEffect, useState } from 'react';
import { useBookingSlots } from 'features/booking/slots';
import { useClientForm } from 'features/booking/BookingClientForm';
import { getDateRangeFromToday } from 'shared/lib/datepicker';
import { useLocation } from 'react-router-dom';

export const Footer = () => {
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

	const book = async () => {
		const isValid = await formMethods.trigger(['phone', 'name']);
		if (isValid) {
			if (isNewBooking) {
				dispatch(toBook(bookingData));
			} else {
				dispatch(editBooking(bookingData));
			}
		}
	};

	const addToWaitingList = () => {
		if (order?.id) {
			dispatch(toWaitingList({ id: order?.id }));
			const [start, end] = getDateRangeFromToday();
			dispatch(
				getWaitingOrders({
					dt_start__gte: start.toISOString(),
					dt_end__lte: end.toISOString(),
				}),
			);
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
