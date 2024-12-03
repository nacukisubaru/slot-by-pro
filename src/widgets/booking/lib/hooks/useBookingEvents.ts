import { getResourcesFree, getResourcesState } from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	getOrdersByDateTime,
	getOrdersByVisit,
	selectBookingThreadMod,
	selectOrderBookingData,
	selectOrderDetail,
	useOrderState,
} from 'entities/orders';
import { useCallback, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useManageSlotAndOrders } from 'features/hallmapToolbar/currentTimeSwitch';
import { formatTime } from 'shared/lib/time';
import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { getOrdersNext } from 'entities/orders/model/ordersThunk';
import { useGetSlotsByDate } from 'features/hallmapToolbar/datePicker/lib/useGetSlotsByDate';

interface UseBookingEventsParams {
	toProhibitClose: (isClose?: boolean) => void;
	enableBooking: () => void;
	successClose: (force?: boolean) => void;
	setBookingError: (errorMessage: string) => void;
}

export const useBookingEvents = ({
	toProhibitClose,
	enableBooking,
	successClose,
	setBookingError,
}: UseBookingEventsParams) => {
	const bookingData = useAppSelector(selectOrderBookingData);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const order = useAppSelector(selectOrderDetail);
	const { isWaitingList } = useOrderState(order);
	const dispatch = useAppDispatch();
	const { pathname } = useLocation();
	const [prohibitBookingAgain, setProhibitBookingAgain] = useState(false);
	const bookingThreadMod = useAppSelector(selectBookingThreadMod);
	const { getSlotsByDate } = useGetSlotsByDate();

	const removeRestrictions = useCallback(() => {
		toProhibitClose(false);
		enableBooking();
	}, [toProhibitClose, enableBooking]);

	const { openSlotsAndScrollTimeline } = useManageSlotAndOrders();

	const switchTimelineAfterBooking = useCallback(() => {
		if (bookingData.dt_start !== selectedTimeslot?.dt_start) {
			const formattedTime = formatTime({
				time: bookingData.dt_start,
				byUtc: true,
			});
			if (formattedTime) {
				openSlotsAndScrollTimeline({
					hours: formattedTime.hours,
					fetchOrders: false,
					day: new Date(bookingData.dt_start),
				});
			}
		}
	}, [bookingData, selectedTimeslot, openSlotsAndScrollTimeline]);

	const onSuccessBookingActions = useCallback(() => {
		toast.success(
			bookingData.id && !isWaitingList
				? `Изменения в бронировании на имя ${bookingData?.person?.name} сохранены!`
				: `Бронирование на имя ${bookingData?.person?.name} успешно создано!`,
		);

		if (pathname === '/') {
			if (bookingThreadMod) {
				dispatch(getOrdersByVisit({}));
				dispatch(
					getResourcesState({ dt_requested: selectedTimeslot?.dt_start as string })
				);
				getSlotsByDate(new Date());
			} else {
				dispatch(
					getOrdersByDateTime({
						dt_start: bookingData.dt_start,
						status: 'appointed',
					}),
				);
			}
		}

		dispatch(getOrdersNext({}))
		switchTimelineAfterBooking();
		successClose(true);
	}, [
		isWaitingList,
		bookingData,
		pathname,
		bookingThreadMod,
		successClose,
		dispatch,
		switchTimelineAfterBooking,
		getSlotsByDate,
		selectedTimeslot
	]);

	const onErrorBookingActions = useCallback(
		(errors: string) => {
			removeRestrictions();
			setBookingError(
				`К сожалению, не удалось создать бронирование по следующей причине: "${errors}". Попробуйте, пожалуйста, изменить время, продолжительность или забронированные ресурсы!`,
			);

			dispatch(
				getResourcesFree({
					duration: bookingData.duration,
					dt_requested_start: bookingData.dt_start,
				}),
			);

			setProhibitBookingAgain(false);
		},
		[bookingData, dispatch, removeRestrictions, setBookingError],
	);

	const toProhibitBooking = () => {
		setProhibitBookingAgain(true);
	};

	return {
		removeRestrictions,
		onSuccessBookingActions,
		onErrorBookingActions,
		toProhibitBooking,
		prohibitBookingAgain,
	};
};
