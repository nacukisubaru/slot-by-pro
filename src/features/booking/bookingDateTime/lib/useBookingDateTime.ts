import {
	selectOrderForBooking,
	updateBookingDate,
	updateBookingDuration,
	updateBookingParticipants,
} from 'entities/orders';
import {
	selectTime,
	selectTimesOptions,
	selectTimeslotDate,
} from 'entities/toolbar/timeslots';
import { getBookingTimeslots } from 'entities/toolbar/timeslots';
import { useCallback, useEffect, useRef, useState } from 'react';
import { formatISODate } from 'shared/lib/datepicker';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	formatTime,
	replaceTimeInISODate,
	timeToMinutes,
} from 'shared/lib/time';
import { TDay, TNewValue } from 'shared/types';

export const useBookingDateTime = () => {
	const timeslotDate = useAppSelector(selectTimeslotDate);
	const timeslotTime = useAppSelector(selectTime);
	const timesOptions = useAppSelector(selectTimesOptions);
	const order = useAppSelector(selectOrderForBooking);

	const [date, setDate] = useState(!order ? timeslotDate : '');
	const [guestCount, setGuest] = useState(0);
	const [duration, setDuration] = useState(0);
	const [time, setTimeString] = useState(!order ? timeslotTime : '');

	const dispatch = useAppDispatch();
	const dataIsLoaded = useRef(false);

	useEffect(() => {
		if (order && !dataIsLoaded.current) {
			const date = order.dt_start;
			const formattedTime = formatTime({ time: date, byUtc: true });
			if (formattedTime) {
				setTimeString(formattedTime.time);
			}
			setDate(date);
		}
		dataIsLoaded.current = true;
	}, [order]);

	const setSlotDate = useCallback(
		(date: TDay) => {
			if (date && time) {
				let isoDate = formatISODate(date);
				isoDate = replaceTimeInISODate(isoDate, time);
				setDate(isoDate);
			}
		},
		[time],
	);

	const setGuests = useCallback((option: TNewValue) => {
		if (option) {
			const participants = Number(option.value);
			setGuest(participants);
		}
	}, []);

	const setTime = useCallback(
		(option: TNewValue) => {
			if (option) {
				const timeValue = option.value;
				const dt_slot = replaceTimeInISODate(date, timeValue);
				setTimeString(timeValue);
				setDate(dt_slot);
			}
		},
		[date],
	);

	const setDurationTime = useCallback((option: TNewValue) => {
		if (option) {
			const durationTime = timeToMinutes(option.value);
			dispatch(updateBookingDuration({ duration: durationTime }));
			setDuration(durationTime);
		}
	}, []);

	useEffect(() => {
		if (date && duration && guestCount) {
			dispatch(updateBookingParticipants({ participants: guestCount }));
			dispatch(updateBookingDuration({ duration }));
			dispatch(updateBookingDate({ date }));
			dispatch(
				getBookingTimeslots({
					count: guestCount,
					duration,
					dt_slot: date,
				}),
			);
		}
	}, [date, duration, guestCount, dispatch]);

	return {
		setGuests,
		setTime,
		setDurationTime,
		setSlotDate,
		setDate,
		timesOptions,
		timeslotDate,
	};
};
