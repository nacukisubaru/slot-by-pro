import {
	selectOrderBookingData,
	selectOrderForBooking,
	updateBookingDate,
	updateBookingDuration,
	updateBookingParticipants,
	updateByPass,
} from 'entities/orders';
import {
	selectTime,
	selectTimesOptions,
	selectTimeslotDate,
	useTimeslotZone,
} from 'entities/toolbar/timeslots';
import { getBookingTimeslots } from 'entities/toolbar/timeslots';
import { useClientForm } from 'features/booking/BookingClientForm';
import { useCallback, useEffect, useRef, useState } from 'react';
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
	const isByPass = useAppSelector(selectOrderBookingData)?.bypass;
	const order = useAppSelector(selectOrderForBooking);

	const [date, setDate] = useState(!order ? timeslotDate : '');
	const [guestCount, setGuest] = useState(0);
	const [duration, setDuration] = useState(0);
	const [time, setTimeString] = useState(!order ? timeslotTime : '');

	const { activeBookingBtn } = useClientForm();
	const dispatch = useAppDispatch();
	const dataIsLoaded = useRef(false);
	const { formatISODateBySlotZone } = useTimeslotZone();

	useEffect(() => {
		if (order && !dataIsLoaded.current) {
			dispatch(updateByPass({ isByPass: order.appointment.bypass }));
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
				let isoDate = formatISODateBySlotZone(date);
				isoDate = replaceTimeInISODate(isoDate, time);
				setDate(isoDate);

				if (isoDate !== order?.dt_start) {
					activeBookingBtn();
				}
			}
		},
		[time, order, activeBookingBtn],
	);

	const setGuests = useCallback(
		(option: TNewValue) => {
			if (option) {
				const participants = Number(option.value);
				setGuest(participants);

				if (option.value !== order?.participants_count.toString()) {
					activeBookingBtn();
				}
			}
		},
		[activeBookingBtn, order],
	);

	const setTime = useCallback(
		(option: TNewValue) => {
			if (option) {
				const timeValue = option.value;
				const dt_slot = replaceTimeInISODate(date, timeValue);
				setTimeString(timeValue);
				setDate(dt_slot);

				const formattedTime = formatTime({
					time: order?.dt_start,
					byUtc: true,
				});

				if (formattedTime && timeValue !== formattedTime.time) {
					activeBookingBtn();
				}
			}
		},
		[date, activeBookingBtn, order],
	);

	const setDurationTime = useCallback(
		(option: TNewValue) => {
			if (option) {
				const durationTime = timeToMinutes(option.value);
				dispatch(updateBookingDuration({ duration: durationTime }));
				setDuration(durationTime);

				if (durationTime !== order?.duration) {
					activeBookingBtn();
				}
			}
		},
		[activeBookingBtn, order, dispatch],
	);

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
					bypass: isByPass,
				}),
			);
		}
	}, [date, duration, guestCount, dispatch, isByPass]);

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
