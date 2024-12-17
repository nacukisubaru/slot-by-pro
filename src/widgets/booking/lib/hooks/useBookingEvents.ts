import { getResourcesFree, getResourcesState } from 'entities/hallmap';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	selectOrderBookingData,
	selectOrderDetail,
	useOrderState,
} from 'entities/orders';
import { useCallback, useState } from 'react';
import { toast } from 'react-toastify';
import { useManageSlotAndOrders } from 'features/hallmapToolbar/currentTimeSwitch';
import { useTimeslotZone } from 'entities/toolbar/timeslots';
import { getOrdersNext } from 'entities/orders/model/ordersThunk';
import { useGetSlotsByDate } from 'features/hallmapToolbar/datePicker/lib/useGetSlotsByDate';
import { setSelectedDate } from 'entities/toolbar/timeslots/model/timeslotsSlice';
import { usePaginationFilter } from 'shared/lib/pagination';
import { useLocation } from 'react-router-dom';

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
	const order = useAppSelector(selectOrderDetail);
	const { isWaitingList } = useOrderState(order);
	const paginationFilter = usePaginationFilter();
	const { pathname } = useLocation();
	const dispatch = useAppDispatch();
	const [prohibitBookingAgain, setProhibitBookingAgain] = useState(false);
	const { formatISODateBySlotZone } = useTimeslotZone();
	const { getSlotsByDate } = useGetSlotsByDate();

	const removeRestrictions = useCallback(() => {
		toProhibitClose(false);
		enableBooking();
	}, [toProhibitClose, enableBooking]);

	const { setCurrentSlotAndGetOrders } = useManageSlotAndOrders();

	const switchTimelineAfterBooking = useCallback(() => {
		setCurrentSlotAndGetOrders({
			hours: new Date().getHours()?.toString(),
			fetchOrders: false,
			day: new Date(),
		});
		const currentDate = formatISODateBySlotZone(new Date());

		dispatch(
			getResourcesState({ dt_requested: currentDate }),
		);
		dispatch(setSelectedDate(new Date()));
	}, [setCurrentSlotAndGetOrders, formatISODateBySlotZone, dispatch]);

	const onSuccessBookingActions = useCallback(() => {
		toast.success(
			bookingData.id && !isWaitingList
				? `Изменения в бронировании на имя ${bookingData?.person?.name} сохранены!`
				: `Бронирование на имя ${bookingData?.person?.name} успешно создано!`,
		);

		if (pathname === '/waiting-list' || pathname === '/bookings') {
			paginationFilter?.fetchDataWithDispatch();
		}
		dispatch(getOrdersNext({}))
		switchTimelineAfterBooking();
		successClose(true);
		getSlotsByDate(new Date());
	}, [
		isWaitingList,
		bookingData,
		successClose,
		dispatch,
		paginationFilter,
		switchTimelineAfterBooking,
		getSlotsByDate,
		pathname,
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
					exclude_appointment: order?.appointment?.id || undefined
				}),
			);

			setProhibitBookingAgain(false);
		},
		[bookingData, dispatch, removeRestrictions, setBookingError, order],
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
