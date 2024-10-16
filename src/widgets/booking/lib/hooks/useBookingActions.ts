import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	createOrder,
	editBooking,
	editOrder,
	selectBookingThreadMod,
	selectOrderBookingData,
	selectOrderDetail,
	toBook,
	toWaitingList,
	updateOrderGroupItem,
	updateWaitingOrderItem,
} from 'entities/orders';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useClientForm } from 'features/booking/BookingClientForm';
import { useLocation } from 'react-router-dom';
import { isRejectedWithValue, PayloadAction } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import {
	OrderBookingData,
	PostOrderResponce,
} from 'entities/orders/model/types';
import { Filters } from 'shared/lib/pagination';
import { CustomError } from 'shared/api';

interface UseBookingActionsParams {
	toProhibitClose: (isClose?: boolean) => void;
	toProhibitBooking: () => void;
	onErrorBookingActions: (errors: string) => void;
	disableBooking: () => void;
	isNewBooking: boolean;
	fetchDataAfterBooking?: (filtersParam?: Filters) => void;
	showConfirm: () => void;
	successClose: () => void;
	idempotencyKey: string;
	prohibitBookingAgain?: boolean;
}

export const useBookingActions = ({
	toProhibitClose,
	isNewBooking,
	idempotencyKey,
	prohibitBookingAgain = false,
	onErrorBookingActions,
	disableBooking,
	fetchDataAfterBooking,
	showConfirm,
	successClose,
	toProhibitBooking,
}: UseBookingActionsParams) => {
	const bookingData = useAppSelector(selectOrderBookingData);
	const order = useAppSelector(selectOrderDetail);
	const bookingThreadMod = useAppSelector(selectBookingThreadMod);
	const dispatch = useAppDispatch();

	const [toastAwaitId, setToastAwaitId] = useState<number | string>('');
	const [prevBookingData, setPrevBookingData] = useState<OrderBookingData>();

	const { formMethods } = useClientForm();
	const { pathname } = useLocation();

	const prevBookingDataIsLoaded = useRef(false);

	const bookOrEdit = useCallback(async (): Promise<
		PayloadAction<PostOrderResponce | CustomError | undefined>
	> => {
		let result;
		const prepareData = {
			...bookingData,
			idempotencyKey,
		};
		if (isNewBooking) {
			if (bookingThreadMod) {
				prepareData.auto_start_visit = true;
			}
			result = await dispatch(toBook(prepareData));
		} else {
			result = await dispatch(editBooking(prepareData));
		}

		toProhibitBooking();
		return result;
	}, [
		bookingData,
		dispatch,
		toProhibitBooking,
		isNewBooking,
		idempotencyKey,
		bookingThreadMod,
	]);

	const book = async (): Promise<PayloadAction<
		PostOrderResponce | CustomError | undefined
	> | void> => {
		const isValid = await formMethods.trigger(['phone', 'name']);
		if (isValid && !prohibitBookingAgain) {
			const result = await bookOrEdit();
			if (isRejectedWithValue(result)) {
				return result;
			}

			const response = result?.payload as PostOrderResponce;
			const responseStatus = response?.status;

			if (pathname === '/waiting-list') {
				fetchDataAfterBooking?.();
			}

			if (responseStatus === 99) {
				onErrorBookingActions(response?.errors);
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
		disableBooking();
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

	const saveOrder = async () => {
		if (bookingData.id) {
			await toProhibitClose();
			const responce = await dispatch(editOrder(bookingData));
			if (pathname === '/waiting-list' || pathname === '/bookings') {
				if (!fetchDataAfterBooking?.()) {
					if (pathname === '/bookings') {
						dispatch(updateOrderGroupItem({id: bookingData.id, updates: bookingData}));
					} else {
						dispatch(updateWaitingOrderItem({id: bookingData.id, updates: bookingData}));
					}
				}
			}
			
			return responce;
		}
	};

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
		if (
			prevBookingData?.dt_start !== bookingData.dt_start ||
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
