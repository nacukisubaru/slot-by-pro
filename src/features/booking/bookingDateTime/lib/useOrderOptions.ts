import { formatTime, minutesToTime } from 'shared/lib/time';
import { selectOrderDetail, updateBookingDate } from 'entities/orders';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { useEffect, useState } from 'react';
import { Option } from 'shared/types';
import {
	selectSelectedTimeslot,
	selectTimesOptions,
} from 'entities/toolbar/timeslots';

export const useOrderOptions = (timeslotDate: string) => {
	const orderDetail = useAppSelector(selectOrderDetail);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const timesOptions = useAppSelector(selectTimesOptions);

	const [dateOption, setDateOption] = useState(
		!orderDetail ? timeslotDate : '',
	);
	const [timeOption, setTimeOption] = useState<Option | null>(null);
	const [guestsOption, setGuestsOption] = useState(
		!orderDetail ? { value: '1', label: '1' } : null,
	);
	const [durationOption, setDurationOption] = useState(
		!orderDetail ? { value: '02:30', label: '02:30' } : null,
	);

	const dispatch = useAppDispatch();

	useEffect(() => {
		if (orderDetail) {
			const dateTime = orderDetail.dt_start;
			const formattedTime = formatTime({
				time: dateTime,
				byUtc: true,
			});
			setDateOption(dateTime);

			if (formattedTime) {
				setTimeOption({
					label: formattedTime.time,
					value: formattedTime.time,
				});
				dispatch(updateBookingDate({ date: dateTime }));
			}

			const guests = orderDetail.participants_count;
			setGuestsOption({
				label: guests.toString(),
				value: guests.toString(),
			});

			const duration = orderDetail.duration;
			const durationTime = minutesToTime(duration);
			setDurationOption({ value: durationTime, label: durationTime });
		} else if (timesOptions.length) {
			setTimeOption(timesOptions[0]);
		}
	}, [orderDetail, timesOptions, dispatch]);

	useEffect(() => {
		if (selectedTimeslot) {
			setTimeOption({
				label: selectedTimeslot.time,
				value: selectedTimeslot.time,
			});
			dispatch(updateBookingDate({ date: selectedTimeslot.dt_start }));
		} else if (timesOptions.length) {
			setTimeOption(timesOptions[0]);
		}
	}, [selectedTimeslot, timesOptions, dispatch]);

	return {
		dateOption,
		timeOption,
		guestsOption,
		durationOption,
	};
};
