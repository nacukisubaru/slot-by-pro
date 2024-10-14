import { getResourcesFree } from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	getOrdersByDateTime,
	getOrdersByVisit,
	selectBookingThreadMod,
	selectOrderBookingData,
} from 'entities/orders';
import { useCallback, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useManageSlotAndOrders } from 'features/hallmapToolbar/currentTimeSwitch';
import { formatTime } from 'shared/lib/time';
import { selectSelectedTimeslot } from 'entities/toolbar/timeslots';
import { setSelectedGuestsTab } from 'entities/toolbar/guests';

interface UseBookingEventsParams {
	toProhibitClose: (isClose?: boolean) => void;
	enableBooking: () => void;
	successClose: () => void;
}

export const useBookingEvents = ({
	toProhibitClose,
	enableBooking,
	successClose,
}: UseBookingEventsParams) => {
	const bookingData = useAppSelector(selectOrderBookingData);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const dispatch = useAppDispatch();
	const { pathname } = useLocation();
	const [prohibitBookingAgain, setProhibitBookingAgain] = useState(false);
	const bookingThreadMod = useAppSelector(selectBookingThreadMod);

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
		toast.success('Бронирование успешно завершено');

		if (pathname === '/') {
			if (bookingThreadMod) {
				dispatch(getOrdersByVisit({}));
			} else {
				dispatch(
					getOrdersByDateTime({
						dt_start: bookingData.dt_start,
						status: 'appointed',
					}),
				);
			}
		}

		if (bookingThreadMod) {
			dispatch(setSelectedGuestsTab({ selectedTab: 'Зал' }));
		}

		switchTimelineAfterBooking();
		successClose();
	}, [
		bookingData,
		pathname,
		bookingThreadMod,
		successClose,
		dispatch,
		switchTimelineAfterBooking,
	]);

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

			setProhibitBookingAgain(false);
		},
		[bookingData, dispatch, removeRestrictions],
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
