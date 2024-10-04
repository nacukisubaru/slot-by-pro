import { formatTime, minutesToTime } from 'shared/lib/time';
import { selectOrderForBooking, updateBookingDate } from 'entities/orders';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { useEffect, useRef, useState } from 'react';
import { Option } from 'shared/types';
import {
	selectSelectedTimeslot,
	selectTimesOptions,
} from 'entities/toolbar/timeslots';

export const useOrderOptions = (
	timeslotDate: string,
	setDate: React.Dispatch<React.SetStateAction<string>>
) => {
	const order = useAppSelector(selectOrderForBooking);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const timesOptions = useAppSelector(selectTimesOptions);

	const [dateOption, setDateOption] = useState(!order ? timeslotDate : '');
	const [timeOption, setTimeOption] = useState<Option | null>(null);
	const [guestsOption, setGuestsOption] = useState(
		!order ? { value: '1', label: '1' } : null,
	);
	const [durationOption, setDurationOption] = useState(
		!order ? { value: '02:30', label: '02:30' } : null,
	);

	const dataIsLoaded = useRef(false);
	const dispatch = useAppDispatch();

	useEffect(() => {
		if (!dataIsLoaded.current) {
			if (order) {
				const dateTime = order?.dt_start;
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

				const guests = order.participants_count;
				setGuestsOption({
					label: guests.toString(),
					value: guests.toString(),
				});

				const duration = order.duration;
				const durationTime = minutesToTime(duration);
				setDurationOption({ value: durationTime, label: durationTime });
				dataIsLoaded.current = true;
			} else if (timesOptions.length) {
				setTimeOption(timesOptions[0]);
				dataIsLoaded.current = true;
			}
		}
	}, [order, timesOptions, dispatch]);

	const optionBySelectedSlotIsLoaded = useRef(false);
	
	useEffect(() => {
		if (!order && !optionBySelectedSlotIsLoaded.current) {
			if (selectedTimeslot) {
				setTimeOption({
					label: selectedTimeslot.time,
					value: selectedTimeslot.time,
				});
				
				dispatch(
					updateBookingDate({ date: selectedTimeslot.dt_start }),
				);

				setDate(selectedTimeslot.dt_start)
			} else if (timesOptions.length) {
				setTimeOption(timesOptions[0]);
			}

			optionBySelectedSlotIsLoaded.current = true;
		}
	}, [selectedTimeslot, order, timesOptions, dispatch, setDate]);

	return {
		dateOption,
		timeOption,
		guestsOption,
		durationOption,
	};
};
