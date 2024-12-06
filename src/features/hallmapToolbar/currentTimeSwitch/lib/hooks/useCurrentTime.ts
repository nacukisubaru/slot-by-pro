import {
	getTimeslotByHours,
	getTimeslotByMinutesRange,
	openSlots,
	selectLastTimeUse,
	selectSelectedTimeslot,
	selectTimeslots,
	selectTimeslotsMap,
	useTimeslotZone,
} from 'entities/toolbar/timeslots';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	formatTime,
	FormatTimeObject,
	getDiffBetweenDates,
	useTime,
} from 'shared/lib/time';
import { TSwitchTimeFunction } from '../types';
import { clearLoadedTable } from 'entities/orders';
import { useManageSlotAndOrders } from './useManageSlotAndOrders';
import { getResourcesState } from 'entities/hallmap';
import { useGetSlotsByDate } from 'features/hallmapToolbar/datePicker/lib/useGetSlotsByDate';
import { setSelectedDate } from 'entities/toolbar/timeslots/model/timeslotsSlice';
import { isToday } from 'date-fns';

export const useCurrentTime = (switchTime: TSwitchTimeFunction) => {
	const dispatch = useAppDispatch();
	const timeslotsMap = useAppSelector(selectTimeslotsMap);
	const timeslots = useAppSelector(selectTimeslots);
	const lastTimeUsed = useAppSelector(selectLastTimeUse);
	const [currentTimeText, setCurrentTimeText] = useState<string>('');
	const prevTimeText = useRef<string>(currentTimeText);
	const { getSlotsByDate } = useGetSlotsByDate();
	const { formatISODateBySlotZone } = useTimeslotZone();
	const selectedTimeSlot = useAppSelector(selectSelectedTimeslot);
	const { formattedTime, time } = useTime();

	const memoizedSwitchTime = useCallback(
		(currentTime: Date) => {
			switchTime(currentTime);
		},
		[switchTime],
	);

	const {
		openSlotsAndScrollTimeline,
		setCurrentSlotAndGetOrders,
		checkCurrentDateSlotDate,
		scrollByHours,
	} = useManageSlotAndOrders();

	const setCurrentTime = async () => {
		dispatch(clearLoadedTable());
		if (timeslots.length) {
			if (formattedTime) {
				const hours = formattedTime.hours;

				if (!checkCurrentDateSlotDate()) {
					await switchTime(new Date());
				} else {
					await dispatch(openSlots({ hours }));
					scrollByHours(hours);
				}

				dispatch(setSelectedDate(new Date()));

				setCurrentSlotAndGetOrders({ day: new Date(), hours });
			}
		}

		const currentDate = formatISODateBySlotZone(new Date());

		dispatch(
			getResourcesState({ dt_requested: currentDate }),
		);

		if (selectedTimeSlot && currentTimeText !== selectedTimeSlot?.time && isToday(selectedTimeSlot?.dt_start)) {
			getSlotsByDate(new Date());
			
			return;
		}
	};

	const autoScrollByTime = useCallback(
		async (formattedTime: FormatTimeObject, time: Date) => {
			if (formattedTime) {
				const { hours } = formattedTime;
				const notEqualsHours = currentTimeText !== `${hours}:00`;
				const slotsByHours = getTimeslotByHours(timeslotsMap, hours);
				if (slotsByHours) {
					const slotByTime = getTimeslotByMinutesRange(
						slotsByHours,
						time,
					);
					if (slotByTime) {
						const formatedTime = formatTime({
							time: slotByTime.dt_start,
						});
						if (formatedTime) {
							const timeText = formatedTime.time;
							const notEqualsTime = currentTimeText !== timeText;
							if (notEqualsTime) {
								setCurrentTimeText(timeText);
							}
						}
					} else {
						if (notEqualsHours) {
							setCurrentTimeText(`${hours}:00`);
						}
					}
				} else {
					if (notEqualsHours) {
						setCurrentTimeText(`${hours}:00`);
					}
				}
			}
		},
		[setCurrentTimeText, currentTimeText, timeslotsMap],
	);

	useEffect(() => {
		if (formattedTime) {
			if (formattedTime.timeWithSec === '00:00:00') {
				memoizedSwitchTime(time);
			} else {
				autoScrollByTime(formattedTime, time);
			}
		}
	}, [formattedTime, time, memoizedSwitchTime, autoScrollByTime]);

	useEffect(() => {
		if (formattedTime) {
			const hours = formattedTime.hours;
			const diffTimes = getDiffBetweenDates(time, lastTimeUsed);
			const diffMinutes =
				diffTimes &&
				(diffTimes.minutes >= 10 || prevTimeText.current === '');

			if (prevTimeText.current !== currentTimeText && diffMinutes) {
				openSlotsAndScrollTimeline({ hours });
			}
		}

		prevTimeText.current = currentTimeText;
	}, [
		currentTimeText,
		time,
		formattedTime,
		lastTimeUsed,
		openSlotsAndScrollTimeline,
		checkCurrentDateSlotDate,
	]);

	return {
		setCurrentTime,
		formattedTime,
		currentTimeText,
	};
};
