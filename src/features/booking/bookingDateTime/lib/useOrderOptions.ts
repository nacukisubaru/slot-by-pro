import { formatTime, minutesToTime } from 'shared/lib/time';
import { resetOrderVisit, selectOrderDetail, selectOrderVisit, updateBookingDate } from 'entities/orders';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { useEffect, useState } from 'react';
import { Option } from 'shared/types';
import {
	selectSelectedTimeslot,
	selectTimesOptions,
} from 'entities/toolbar/timeslots';

export const useOrderOptions = (timeslotDate: string) => {
	const orderDetail = useAppSelector(selectOrderDetail);
	const orderVisit = useAppSelector(selectOrderVisit);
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
		if (orderDetail || orderVisit) {
			const dateTime = orderVisit?.dt_start || orderDetail?.dt_start as string;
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

			const guests = orderVisit?.participants_count || orderDetail?.participants_count as number;
			setGuestsOption({
				label: guests.toString(),
				value: guests.toString(),
			});

			const duration = orderVisit?.duration || orderDetail?.duration as number;
			const durationTime = minutesToTime(duration);
			setDurationOption({ value: durationTime, label: durationTime });
		} else if (timesOptions.length) {
			setTimeOption(timesOptions[0]);
		}
	}, [orderDetail, orderVisit, timesOptions, dispatch]);

	useEffect(() => {
		if (!orderVisit) {
			if (selectedTimeslot) {
				setTimeOption({
					label: selectedTimeslot.time,
					value: selectedTimeslot.time,
				});
				dispatch(updateBookingDate({ date: selectedTimeslot.dt_start }));
			} else if (timesOptions.length) {
				setTimeOption(timesOptions[0]);
			}
		}
	}, [selectedTimeslot, orderVisit, timesOptions, dispatch]);

	return {
		dateOption,
		timeOption,
		guestsOption,
		durationOption,
	};
};
