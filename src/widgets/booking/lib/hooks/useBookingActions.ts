import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	createOrder,
	editBooking,
	editOrder,
	selectOrderBookingData,
	selectOrderDetail,
	toBook,
	toWaitingList,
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
				const toastId = toast.info(
					'Проверяем доступность ресурсов...',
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
			if (
				prevBookingData?.dt_start === bookingData.dt_start &&
				prevBookingData?.bypass === bookingData.bypass
			) {
				return await fastSaveOrder();
			} else {
				showConfirm();
			}
		} else {
			return await book();
		}
	};

	const fastSaveOrder = async () => {
		const saveResult = await saveOrder();
		if (!isRejectedWithValue(saveResult)) {
			successClose();
			toast.success('Изменения сохранены!');
		}

		return saveResult;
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
			return await dispatch(editOrder(bookingData));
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
			return await fastSaveOrder();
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
