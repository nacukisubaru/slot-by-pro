import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	createOrder,
	editBooking,
	editOrder,
	selectOrderBookingData,
	selectOrderDetail,
	selectOrderEditData,
	toBook,
	toWaitingList,
} from 'entities/orders';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useClientForm } from 'features/booking/BookingClientForm';
import { useLocation } from 'react-router-dom';
import { isRejectedWithValue, PayloadAction } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { OrderBookingData } from 'entities/orders/model/types';
import { Filters } from 'shared/lib/pagination';

interface UseBookingActionsParams {
	toProhibitClose: (isClose?: boolean) => void;
	onErrorBookingActions: (errors: string) => void;
	disableBooking: () => void;
	isNewBooking: boolean;
	fetchDataAfterBooking?: (filtersParam?: Filters) => void;
	showConfirm: () => void;
	successClose: () => void;
	idempotencyKey: string;
}

export const useBookingActions = ({
	toProhibitClose,
	isNewBooking,
	idempotencyKey,
	onErrorBookingActions,
	disableBooking,
	fetchDataAfterBooking,
	showConfirm,
	successClose,
}: UseBookingActionsParams) => {
	const bookingData = useAppSelector(selectOrderBookingData);
	const order = useAppSelector(selectOrderDetail);
	const dispatch = useAppDispatch();

	const [toastAwaitId, setToastAwaitId] = useState<number | string>('');
	const { formMethods } = useClientForm();
	const { pathname } = useLocation();

	const bookOrEdit = useCallback(async () => {
		let result;
		const prepareData = {
			...bookingData,
			idempotencyKey,
		};
		if (isNewBooking) {
			result = await dispatch(toBook(prepareData));
		} else {
			result = await dispatch(editBooking(prepareData));
		}

		return result;
	}, [bookingData, dispatch, isNewBooking, idempotencyKey]);

	const book = async (): Promise<PayloadAction<unknown> | void> => {
		const isValid = await formMethods.trigger(['phone', 'name']);
		if (isValid) {
			const result = await bookOrEdit();
			const responseStatus = result.payload?.status;
			if (pathname === '/waiting-list') {
				fetchDataAfterBooking?.();
			}

			if (isRejectedWithValue(result)) {
				return result;
			}

			if (responseStatus === 99) {
				onErrorBookingActions(result.payload.errors);
			} else {
				const toastId = toast.success(
					'Пожалуйста подождите завершения бронирования...',
					{ autoClose: false },
				);
				setToastAwaitId(toastId);
				disableBooking();
				toProhibitClose();
			}
		}
	};

	const saveOrderOrBook = async () => {
		if (bookingData.id) {
			showConfirm();
		} else {
			return await book();
		}
	};

	const addToWaitingList = async () => {
		toProhibitClose();
		setDisable(true);
		let result;
		if (order?.id) {
			result = await dispatch(toWaitingList({ id: order?.id }));
		} else {
			const response = await dispatch(createOrder(bookingData));
			if (isRejectedWithValue(response)) {
				return response;
			}

			const orderId = response.payload.id;
			if (orderId) {
				result = await dispatch(toWaitingList({ id: orderId }));
			}
		}

		return result;
	};

	const orderEditData = useAppSelector(selectOrderEditData);

	const saveOrder = async () => {
		if (bookingData.id) {
			await toProhibitClose();
			return await dispatch(editOrder(orderEditData));
		}
	};

	const [prevBookingData, setPrevBookingData] = useState<OrderBookingData>();
	const prevBookingDataIsLoaded = useRef(false);

	useEffect(() => {
		if (
			bookingData.dt_start &&
			bookingData.duration &&
			bookingData.participants_count &&
			!prevBookingDataIsLoaded.current
		) {
			setPrevBookingData(bookingData);
			prevBookingDataIsLoaded.current = true;
		}
	}, [bookingData]);

	const saveOrderOrBooking = async () => {
		console.log({ prevBookingData, bookingData });
		if (
			prevBookingData?.dt_start !== bookingData.dt_start ||
			prevBookingData?.duration !== bookingData.duration ||
			prevBookingData?.participants_count !==
				bookingData.participants_count ||
			prevBookingData?.bypass !== bookingData.bypass
		) {
			return await book();
		} else {
			const saveResult = await saveOrder();
			if (!isRejectedWithValue(saveResult)) {
				successClose();
				toast.success('Данные успешно отправлены');
			}
			return saveResult;
		}
	};

	return {
		bookOrEdit,
		book,
		saveOrderOrBook,
		addToWaitingList,
		saveOrderOrBooking,
		setToastAwaitId,
		toastAwaitId,
	};
};
