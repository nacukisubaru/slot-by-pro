import {
	getTimeslotByHours,
	getTimeslotByMinutesRange,
	isCurrentDateSlotDate,
	openSlots,
	scrollToSlot,
	selectLastTimeUse,
	selectTimeslots,
	selectTimeslotsMap,
	toSelectTimeslot,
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
import { selectGuestsTab } from 'entities/toolbar/guests';
import { clearLoadedTable, getOrdersByDateTime } from 'entities/orders';

export const useCurrentTime = (switchTime: TSwitchTimeFunction) => {
	const dispatch = useAppDispatch();
	const timeslotsMap = useAppSelector(selectTimeslotsMap);
	const timeslots = useAppSelector(selectTimeslots);
	const lastTimeUsed = useAppSelector(selectLastTimeUse);
	const [currentTimeText, setCurrentTimeText] = useState<string>('');
	const prevTimeText = useRef<string>(currentTimeText);
	const { formattedTime, time } = useTime();
	const currentTab = useAppSelector(selectGuestsTab);

	const memoizedSwitchTime = useCallback(
		(currentTime: Date) => {
			switchTime(currentTime);
		},
		[switchTime],
	);

	const setCurrentSlotAndGetOrders = useCallback(
		async (hours: string) => {
			const openedTimeslots = getTimeslotByHours(timeslotsMap, hours);
			if (openedTimeslots) {
				const day = new Date();
				const findedSlot = getTimeslotByMinutesRange(
					openedTimeslots,
					day,
				);

				if (findedSlot) {
					const dt_start = findedSlot.dt_start;
					dispatch(
						toSelectTimeslot({
							slot: findedSlot,
						}),
					);
					if (currentTab !== 'Ожидание') {
						dispatch(
							getOrdersByDateTime({
								dt_start,
								status: 'appointed',
							}),
						);
					}
				}
			}
		},
		[dispatch, timeslotsMap, currentTab],
	);

	const checkCurrentDateSlotDate = useCallback(() => {
		if (timeslots.length) {
			return isCurrentDateSlotDate(timeslots[0]);
		}
	}, [timeslots]);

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

				setCurrentSlotAndGetOrders(hours);
			}
		}
	};

	const scrollByHours = (hours: string) => {
		scrollToSlot(hours);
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

	const openSlotsAndScrollTimeline = useCallback(
		async (hours: string) => {
			if (checkCurrentDateSlotDate()) {
				await dispatch(openSlots({ hours, isAuto: true }));
				await setCurrentSlotAndGetOrders(hours);
				scrollByHours(hours);
			}
		},
		[dispatch, setCurrentSlotAndGetOrders, checkCurrentDateSlotDate],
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
				openSlotsAndScrollTimeline(hours);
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
