import {
	selectBookingThreadMod,
	selectOrderBookingData,
	selectOrderDetail,
	setBookingThreadMod,
	updateBookingDate,
} from 'entities/orders';
import {
	BookingTime,
	selectActiveBookingTime,
	selectBookingTimes,
	selectDisableBookingTime,
	selectSelectedTimeslot,
} from 'entities/toolbar/timeslots';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { useBookingSlots } from './useBookingSlots';
import { getResourcesFree } from 'entities/hallmap';

export const useSlots = () => {
	const bookingTimes = useAppSelector(selectBookingTimes);
	const order = useAppSelector(selectOrderDetail);
	const activeBookingTime = useAppSelector(selectActiveBookingTime);
	const disabledBookingTime = useAppSelector(selectDisableBookingTime);
	const { setCurrentActive, currentActive } = useBookingSlots();
	const dispatch = useAppDispatch();
	const [bookingStreamModWasUsed, setUseBookingStreamMod] = useState(false);
	const bookingStreamMod = useAppSelector(selectBookingThreadMod);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const bookingData = useAppSelector(selectOrderBookingData);

	const prevActiveBookingTimeRef = useRef<BookingTime | null>(null);

	const updateBookingDataAndChangeSlot = useCallback(
		(bookingTime: BookingTime) => {
			dispatch(updateBookingDate({ date: bookingTime.date }));
		},
		[dispatch],
	);

	const setResourcesByBookingTime = useCallback(
		(
			bookingTime: BookingTime,
			updateDateOfBooking: boolean = false,
			resetCurrentActive = false,
		) => {
			//TODO попросить исправить на бэкенде букинг слоты должны приходить в соответствии с переданной
			//длительностью сейчас какую длительность мы бы не передали всегда придет 150 как только исправить убрать
			//если так и нужно то тогда оставить как есть
			bookingTime = { ...bookingTime, duration: bookingData.duration };
			if (bookingTime) {
				if (updateDateOfBooking) {
					updateBookingDataAndChangeSlot(bookingTime);
				}

				let time = bookingTime.time;
				if (resetCurrentActive) {
					time = '';
				}
				setCurrentActive(time);

				dispatch(
					getResourcesFree({
						dt_requested_start: bookingTime.date,
						duration: bookingTime.duration,
						exclude_appointment: order?.appointment?.id || undefined
					}),
				);

				if (bookingStreamModWasUsed) {
					if (selectedTimeslot?.dt_start === bookingTime.date) {
						dispatch(setBookingThreadMod({ isWork: true }));
					} else {
						dispatch(setBookingThreadMod({ isWork: false }));
					}
				}
			}
		},
		[
			order,
			bookingStreamModWasUsed,
			selectedTimeslot,
			bookingData,
			dispatch,
			setCurrentActive,
			updateBookingDataAndChangeSlot,
		],
	);

	const activeSlot = (bookingTime: BookingTime) => {
		if (bookingTime.time !== disabledBookingTime?.time) {
			setResourcesByBookingTime(bookingTime, true);
		} else {
			setResourcesByBookingTime(bookingTime, true, !bookingData?.id);
		}
	};

	useEffect(() => {
		if (
			disabledBookingTime &&
			disabledBookingTime !== prevActiveBookingTimeRef.current
		) {
			setResourcesByBookingTime(
				disabledBookingTime,
				false,
				!bookingData?.id,
			);
			prevActiveBookingTimeRef.current = disabledBookingTime;
		}
		// eslint-disable-next-line
	}, [disabledBookingTime, setResourcesByBookingTime]);

	useEffect(() => {
		if (
			activeBookingTime &&
			activeBookingTime !== prevActiveBookingTimeRef.current
		) {
			setResourcesByBookingTime(activeBookingTime);
			prevActiveBookingTimeRef.current = activeBookingTime;
		}
	}, [activeBookingTime, setResourcesByBookingTime]);

	useEffect(() => {
		if (bookingStreamMod) {
			setUseBookingStreamMod(true);
		}
	}, [bookingStreamMod]);

	return {
		bookingTimes,
		currentActive,
		disabledBookingTime,
		activeSlot,
		activeBookingTime,
	};
};
