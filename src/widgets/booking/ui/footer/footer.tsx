import { ButtonOutlined } from 'shared/ui/buttons/buttonOutlined';
import { Container } from './styles';
import {
	getResourcesFree,
	selectHallmapSelectedTables,
	selectisConflict,
} from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	createOrder,
	editBooking,
	editOrder,
	getOrdersByDateTime,
	getWaitingOrders,
	resetBookingData,
	resetOrderVisit,
	selectOrderBookingData,
	selectOrderDetail,
	selectOrderEditData,
	toBook,
	toWaitingList,
	updateBookingId,
} from 'entities/orders';
import { FC, useCallback, useEffect, useRef, useState } from 'react';
import { useBookingSlots } from 'features/booking/slots';
import { useClientForm } from 'features/booking/BookingClientForm';
import { getDateRangeFromToday } from 'shared/lib/datepicker';
import { useLocation } from 'react-router-dom';
import { BookingProps } from '../types';
import { CustomError } from 'shared/api';
import { isRejectedWithValue, PayloadAction } from '@reduxjs/toolkit';
import { withAsyncActionFeedback } from 'shared/ui/asyncAction';
import { ButtonContained } from 'shared/ui/buttons/buttonContained';
import { toast } from 'react-toastify';
import { useModal } from 'shared/lib/modal';
import { showError } from 'shared/lib/asyncActionFeedback';
import { ButtonText } from 'shared/ui/buttons/buttonText';
import { OrderEditData } from 'entities/orders/model/types';
import { Confirm } from 'shared/ui/confirm';
import { ModalProvider } from 'shared/ui/modal';

//TODO any исправить
const ActionButtonWithFeedback = withAsyncActionFeedback(ButtonContained, true);
const ActionSaveWithFeedback = withAsyncActionFeedback(ButtonContained);
const WaitingListButtonWithFeedback = withAsyncActionFeedback(
	ButtonText as any,
);

interface FooterProps extends BookingProps {
	toProhibitClose: (isClose?: boolean) => void;
}

export const Footer: FC<FooterProps> = ({
	fetchDataAfterBooking,
	toProhibitClose,
}) => {
	const isConflict = useAppSelector(selectisConflict);
	const bookingData = useAppSelector(selectOrderBookingData);
	const selectedResources = useAppSelector(selectHallmapSelectedTables);
	const order = useAppSelector(selectOrderDetail);
	const dispatch = useAppDispatch();
	const idempotencyKey = useRef(crypto.randomUUID());

	const [isDisabled, setDisable] = useState(false);
	const [isNewBooking, setIsNewBooking] = useState(true);
	const [toastAwaitId, setToastAwaitId] = useState<number | string>('');
	const [isDisabledSaveButton, setDisableSaveButton] = useState(true);
	const [showConfirm, setShowConfirm] = useState(false);

	const { currentActive } = useBookingSlots();
	const { formMethods } = useClientForm();
	const { pathname } = useLocation();
	const { closeModal } = useModal();

	const getWaitingOrdersList = () => {
		const [start, end] = getDateRangeFromToday(true);
		dispatch(
			getWaitingOrders({
				dt_start__gte: start.toISOString(),
				dt_end__lte: end.toISOString(),
			}),
		);
	};

	const bookOrEdit = useCallback(async () => {
		let result;
		const prepareData = {
			...bookingData,
			idempotencyKey: idempotencyKey.current,
		};
		if (isNewBooking) {
			result = await dispatch(toBook(prepareData));
		} else {
			result = await dispatch(editBooking(prepareData));
		}

		return result;
	}, [bookingData, dispatch, isNewBooking]);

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
				setDisable(true);
				toProhibitClose();
			}
		}
	};

	const saveOrderOrBook = async () => {
		if (bookingData.id) {
			setShowConfirm(true);
		} else {
			return await book();
		}
	}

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
			return await dispatch(
				editOrder(orderEditData),
			);
		}
	};

	const successClose = useCallback(() => {
		closeModal();
		dispatch(resetBookingData());
		dispatch(resetOrderVisit());
		getWaitingOrdersList();
		setShowConfirm(false);
	}, [closeModal, dispatch]);

	useEffect(() => {
		if (isConflict || !currentActive || !selectedResources.length) {
			setDisable(true);
			idempotencyKey.current = crypto.randomUUID();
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

	const removeRestrictions = useCallback(() => {
		toProhibitClose(false);
		setDisable(false);
	}, [toProhibitClose]);

	const onSuccessBookingActions = useCallback(() => {
		toast.success('Бронирование успешно завершено');

		if (pathname === '/') {
			dispatch(
				getOrdersByDateTime({
					dt_start: bookingData.dt_start,
					status: 'appointed',
				}),
			);
		}

		successClose();
	}, [bookingData, successClose, dispatch, pathname]);

	const onErrorBookingActions = useCallback(
		(errors: string) => {
			removeRestrictions();
			toast.error(`Ошибка бронирования. ${errors}`);

			dispatch(
				getResourcesFree({
					duration: bookingData.duration,
					dt_requested_start: bookingData.dt_start,
				}),
			);
		},
		[bookingData, dispatch, removeRestrictions],
	);

	const handleBookingStatusCheck = useCallback(
		async (intervalId: NodeJS.Timeout) => {
			const result = await bookOrEdit();

			if (isRejectedWithValue(result)) {
				showError(result.payload as CustomError);
				removeRestrictions();
				return;
			}

			const responseStatus = result.payload?.status;
			if (responseStatus) {
				toast.dismiss(toastAwaitId);
				clearInterval(intervalId);
				setToastAwaitId(0);

				if (responseStatus === 1) {
					onSuccessBookingActions();
				} else if (responseStatus === 99) {
					onErrorBookingActions(result.payload?.errors);
				}
			}
		},
		[
			toastAwaitId,
			bookOrEdit,
			removeRestrictions,
			onSuccessBookingActions,
			onErrorBookingActions,
		],
	);

	useEffect(() => {
		if (toastAwaitId) {
			const intervalId = setInterval(async () => {
				await handleBookingStatusCheck(intervalId);
			}, 5000);

			return () => clearInterval(intervalId);
		}
	}, [toastAwaitId, handleBookingStatusCheck]);


	const [prevBookingData, setPrevBookingData] = useState<OrderEditData>(orderEditData);
	const prevBookingDataIsLoaded = useRef(true);

	useEffect(() => {
		if (prevBookingDataIsLoaded.current) {
			setPrevBookingData(orderEditData);
			prevBookingDataIsLoaded.current = false;
		}
	}, [orderEditData]);

    useEffect(() => {
        if (orderEditData.id) {
			if (prevBookingData === orderEditData) {
				setDisableSaveButton(true);
			} else if ( prevBookingData !== orderEditData) {
				setDisableSaveButton(false);
			}
        }
		
    }, [orderEditData, 
		prevBookingData
	]);

	return (
		<Container>
			<ActionButtonWithFeedback 
				disabled={bookingData.id ? isDisabledSaveButton : isDisabled} 
				onClick={saveOrderOrBook}
			>
				{bookingData.id ? (
					'Сохранить'
				): 'Забронировать'}
			</ActionButtonWithFeedback>

			{bookingData.id && showConfirm && (
				<ModalProvider openByDefault={true}>
				<Confirm
					title={'Вы действительно хотите сохранить бронирование?'}
					confirmButton={
						<ActionSaveWithFeedback 
							onClick={saveOrder}
							onSuccess={successClose}
						>
							Да
						</ActionSaveWithFeedback >
					}
					canClose={false}
					onClose={() => {setShowConfirm(false)}}
				/>
				</ModalProvider>
			)}

			<WaitingListButtonWithFeedback
				color={'main'}
				onClick={addToWaitingList}
				hideButton={
					pathname === '/waiting-list' && order ? true : false
				}
				onSuccess={successClose}
			>
				В лист ожидания
			</WaitingListButtonWithFeedback>
		</Container>
	);
};
