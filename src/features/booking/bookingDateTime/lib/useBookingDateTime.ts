import {
	selectBookingApplicationMod,
	selectBookingThreadMod,
	selectOrderBookingData,
	selectOrderForBooking,
	setBookingThreadMod,
	updateBookingDate,
	updateBookingDuration,
	updateBookingParticipants,
	updateByPass,
} from 'entities/orders';
import {
	selectActiveBookingTime,
	selectSelectedTimeslot,
	selectTime,
	selectTimesOptions,
	selectTimeslotDate,
	useTimeslotZone,
} from 'entities/toolbar/timeslots';
import { getBookingTimeslots } from 'entities/toolbar/timeslots';
import { useClientForm } from 'features/booking/BookingClientForm';
import { useBookingSlots } from 'features/booking/slots';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { formatTime, timeToMinutes } from 'shared/lib/time';
import { TDay, TNewValue } from 'shared/types';

export const useBookingDateTime = () => {
	const timeslotDate = useAppSelector(selectTimeslotDate);
	const timeslotTime = useAppSelector(selectTime);
	const timesOptions = useAppSelector(selectTimesOptions);
		const activeBookingTime = useAppSelector(selectActiveBookingTime);
	const isByPass = useAppSelector(selectOrderBookingData)?.bypass;
	const order = useAppSelector(selectOrderForBooking);
	const applictionMod = useAppSelector(selectBookingApplicationMod);

	const [date, setDate] = useState(!order ? timeslotDate : '');
	const [guestCount, setGuest] = useState(0);
	const [duration, setDuration] = useState(0);
	const [time, setTimeString] = useState(!order ? timeslotTime : '');

	const { activeBookingBtn } = useClientForm();
	const dispatch = useAppDispatch();
	const dataIsLoaded = useRef(false);
	const { formatISODateBySlotZone, replaceTimeInISODateBySlotZone } =
		useTimeslotZone();

	const [bookingThreadModWasUsed, setUseBookingThreadMod] = useState(false);
	const bookingThreadMod = useAppSelector(selectBookingThreadMod);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);

	const { setCurrentActive } = useBookingSlots();

	useEffect(() => {
		if (order && !dataIsLoaded.current) {
			const isByPass = order?.appointment?.bypass;
			if (isByPass) {
				dispatch(updateByPass({ isByPass }));
			}

			const date = order.dt_start;
			const formattedTime = formatTime({ time: date, byUtc: true });
			if (formattedTime) {
				setTimeString(formattedTime.time);
			}
			setDate(date);
		}
		dataIsLoaded.current = true;
	}, [order, dispatch]);

	const toggleStreamingBookingMode = useCallback(
		(isoDate: string) => {
			if (bookingThreadMod) {
				if (isoDate !== selectedTimeslot?.dt_start) {
					dispatch(setBookingThreadMod({ isWork: false }));
				}
				setUseBookingThreadMod(true);
			} else if (bookingThreadModWasUsed) {
				if (isoDate === selectedTimeslot?.dt_start) {
					dispatch(setBookingThreadMod({ isWork: true }));
				}
			}
		},
		[bookingThreadMod, bookingThreadModWasUsed, selectedTimeslot, dispatch],
	);

	const setSlotDate = useCallback(
		(date: TDay) => {
			if (date && time) {
				let isoDate = formatISODateBySlotZone(date);
				isoDate = replaceTimeInISODateBySlotZone(isoDate, time);
				setDate(isoDate);

				if (isoDate !== order?.dt_start) {
					activeBookingBtn();
				}

				toggleStreamingBookingMode(isoDate);
				setCurrentActive('');
			}
		},
		[
			time,
			order,
			activeBookingBtn,
			formatISODateBySlotZone,
			toggleStreamingBookingMode,
			replaceTimeInISODateBySlotZone,
			setCurrentActive,
		],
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
				const dt_slot = replaceTimeInISODateBySlotZone(date, timeValue);
				setTimeString(timeValue);
				setDate(dt_slot);

				const formattedTime = formatTime({
					time: order?.dt_start,
					byUtc: true,
				});

				if (formattedTime && timeValue !== formattedTime.time) {
					activeBookingBtn();
				}

				toggleStreamingBookingMode(dt_slot);
				setCurrentActive('');
			}
		},
		[
			date,
			order,
			activeBookingBtn,
			toggleStreamingBookingMode,
			replaceTimeInISODateBySlotZone,
			setCurrentActive,
		],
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
			if (!applictionMod) {
				dispatch(
					getBookingTimeslots({
						count: guestCount,
						duration,
						dt_slot: date,
						bypass: isByPass,
					}),
				);
			}
		}
	}, [date, duration, guestCount, dispatch, isByPass, applictionMod]);

	useEffect(() => {
		if (selectedTimeslot) {
			const formattedTime = formatTime({
				time: order ? order.dt_start :  selectedTimeslot.dt_start,
				byUtc: true,
			});
			if (formattedTime) {
				setTimeString(formattedTime.time);
			}
		}
		//eslint-disable-next-line
	}, [selectedTimeslot]);
	
	return {
		activeBookingTime,
		duration,
		setGuests,
		setTime,
		setDurationTime,
		setSlotDate,
		setDate,
		timesOptions,
		timeslotDate,
	};
};
