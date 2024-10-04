import { getResourcesFree } from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { getOrdersByDateTime, selectOrderBookingData } from 'entities/orders';
import { useCallback, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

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
	const dispatch = useAppDispatch();
	const { pathname } = useLocation();
	const [prohibitBookingAgain, setProhibitBookingAgain] = useState(false);

	const removeRestrictions = useCallback(() => {
		toProhibitClose(false);
		enableBooking();
	}, [toProhibitClose, enableBooking]);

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
