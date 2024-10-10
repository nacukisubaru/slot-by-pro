import { updateBookingDate } from 'entities/orders';
import {
	BookingTime,
	selectActiveBookingTime,
	selectBookingTimes,
	selectDisableBookingTime,
} from 'entities/toolbar/timeslots';
import { useCallback, useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { useBookingSlots } from './useBookingSlots';
import { getResourcesFree } from 'entities/hallmap';

export const useSlots = () => {
	const bookingTimes = useAppSelector(selectBookingTimes);
	const activeBookingTime = useAppSelector(selectActiveBookingTime);
	const disabledBookingTime = useAppSelector(selectDisableBookingTime);
	const { setCurrentActive, currentActive } = useBookingSlots();
	const dispatch = useAppDispatch();

	const prevActiveBookingTimeRef = useRef<BookingTime | null>(null);

	const updateBookingDataAndChangeSlot = useCallback(
		(bookingTime: BookingTime) => {
			dispatch(updateBookingDate({ date: bookingTime.date }));
		},
		[dispatch],
	);

	const setResourcesByBookingTime = useCallback(
		(bookingTime: BookingTime, updateDateOfBooking: boolean = false) => {
			if (bookingTime) {
				if (updateDateOfBooking) {
					updateBookingDataAndChangeSlot(bookingTime);
				}

				setCurrentActive(bookingTime.time);
				dispatch(
					getResourcesFree({
						dt_requested_start: bookingTime.date,
						duration: bookingTime.duration,
					}),
				);
			}
		},
		[dispatch, setCurrentActive, updateBookingDataAndChangeSlot],
	);

	const activeSlot = (bookingTime: BookingTime) => {
		if (bookingTime.time !== disabledBookingTime) {
			setResourcesByBookingTime(bookingTime, true);
		}
	};

	useEffect(() => {
		if (
			activeBookingTime &&
			activeBookingTime !== prevActiveBookingTimeRef.current
		) {
			setResourcesByBookingTime(activeBookingTime);
			prevActiveBookingTimeRef.current = activeBookingTime;
		}
	}, [activeBookingTime, setResourcesByBookingTime]);

	return { bookingTimes, currentActive, disabledBookingTime, activeSlot };
};
