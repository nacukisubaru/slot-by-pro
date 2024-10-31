import {
	closeSlots,
	openSlots,
	selectErrorTimeslots,
	toSelectTimeslot,
	selectTimeslots,
	selectTimeslotsLoader,
	selectTimeslotsMap,
	TimeslotMapItem,
	TimeslotsMap,
	UpdateTimeslotParams,
	selectSelectedTimeslot,
} from 'entities/toolbar/timeslots';
import { LegacyRef, useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { addDays, subDays } from 'date-fns';

import { getResourcesState } from 'entities/hallmap';
import { getOrdersByDateTime } from 'entities/orders/model/ordersThunk';
import { TChangeDayFunc } from './types';
import { selectGuestsTab, setSelectedGuestsTab } from 'entities/toolbar/guests';
import {
	clearLoadedTable,
	resetOrderDetail,
	useOrderInfo,
} from 'entities/orders';
import { useDebounceCallback } from 'shared/lib/debounce';
import { formatTime } from 'shared/lib/time';
import { useGetSlotsByDate } from 'features/hallmapToolbar/datePicker/lib/useGetSlotsByDate';

export const useTimeslots = (changeDay: TChangeDayFunc) => {
	const ref: LegacyRef<HTMLDivElement> | undefined = useRef(null);
	const dispatch = useAppDispatch();
	const timeslots = useAppSelector(selectTimeslotsMap);
	const timeslotsList = useAppSelector(selectTimeslots);
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const error = useAppSelector(selectErrorTimeslots);
	const isLoadingTimeslots = useAppSelector(selectTimeslotsLoader);
	const { getSlotsByDate } = useGetSlotsByDate();
	const [scrollCoord, setScrollCoord] = useState(0);
	const [isComponentInit, setComponentInit] = useState(false);
	const [enableSlotUpdatesBy, setEnableSlotUpdatesByOptions] =
		useState<UpdateTimeslotParams>({
			first: true,
			last: false,
		});
	const currentTab = useAppSelector(selectGuestsTab);

	const changeDayCallback = useCallback(
		(day: Date) => {
			changeDay(day);
		},
		[changeDay],
	);

	useEffect(() => {
		if (isComponentInit) {
			changeDayCallback(new Date());
		}
		setComponentInit(true);
	}, [isComponentInit, changeDayCallback]);

	const debounceGetOrdersByDateTime = useDebounceCallback(
		(dt_start: string) => {
			dispatch(
				getOrdersByDateTime({
					dt_start,
					status: 'appointed',
				}),
			);
		},
		300,
	);

	const openSlotsList = (timeslot: TimeslotsMap) => {
		dispatch(clearLoadedTable());
		const hours = timeslot[0];
		const timeslotItem: TimeslotMapItem[] = timeslot[1];
		if (!timeslotItem[0].is_open) {
			dispatch(openSlots({ hours }));
			dispatch(
				toSelectTimeslot({
					slot: timeslotItem[0],
				}),
			);
			if (currentTab !== 'Ожидание') {
				debounceGetOrdersByDateTime(timeslotItem[0].dt_start);
			}

			if (currentTab === 'Зал') {
				dispatch(setSelectedGuestsTab({ selectedTab: 'Ожидание' }));
			}
		}
	};

	const closeSlotsList = (hours: string) => {
		dispatch(closeSlots({ hours }));
	};

	const scroll = (scrollOptions: ScrollToOptions) => {
		ref.current && ref.current.scroll(scrollOptions);
	};

	const scrollToRight = () => {
		if (!enableSlotUpdatesBy.last) {
			const coord = scrollCoord + 135;
			setScrollCoord(coord);
			scroll({ left: coord });
		}

		updateTimeslots('last');
	};

	const scrollToLeft = () => {
		if (!enableSlotUpdatesBy.first) {
			const coord = scrollCoord - 135;
			setScrollCoord(coord);
			scroll({ left: coord });
		}

		updateTimeslots('first');
	};

	const updateTimeslots = (checkBy: string = '') => {
		let currentDay = new Date(timeslotsList[0].dt_start);
		if (checkBy === 'last' && enableSlotUpdatesBy.last) {
			currentDay = addDays(currentDay, 1);
			changeDay(currentDay);
			scroll({ left: 0 });
			setScrollCoord(0);
		} else if (checkBy === 'first' && enableSlotUpdatesBy.first) {
			currentDay = subDays(currentDay, 1);
			changeDay(currentDay);
		}
	};

	const enableSlotUpdatesHandler = (options: UpdateTimeslotParams) => {
		setEnableSlotUpdatesByOptions(prev => {
			return { ...prev, ...options };
		});
	};

	const selectSlot = (slot: TimeslotMapItem) => {
		dispatch(clearLoadedTable());
		dispatch(resetOrderDetail());
		const formattedTime = formatTime({ time: slot.dt_start });

		if (formattedTime) {
			dispatch(openSlots({ hours: formattedTime.hours }));
		}
		dispatch(toSelectTimeslot({ slot, resetIfSlotMatches: true }));
		if (currentTab !== 'Ожидание') {
			debounceGetOrdersByDateTime(slot.dt_start);
		}

		if (currentTab === 'Зал') {
			dispatch(setSelectedGuestsTab({ selectedTab: 'Ожидание' }));
		}
	};

	useEffect(() => {
		if (!isLoadingTimeslots && ref.current) {
			const scrollContainer = ref.current;
			const handleScroll = () => {
				const scrollLeft = scrollContainer.scrollLeft;
				setScrollCoord(scrollLeft);
			};

			scrollContainer.addEventListener('scroll', handleScroll);
			return () =>
				scrollContainer.removeEventListener('scroll', handleScroll);
		}
	}, [isLoadingTimeslots]);

	useEffect(() => {
		if (selectedTimeslot?.dt_start) {
			const intervalId = setInterval(() => {
				dispatch(
					getResourcesState({
						dt_requested: selectedTimeslot?.dt_start,
					}),
				);
			}, 30000);

			return () => {
				clearInterval(intervalId);
			};
		}
	}, [selectedTimeslot, dispatch]);

	useEffect(() => {
		if (selectedTimeslot) {
			dispatch(
				getResourcesState({ dt_requested: selectedTimeslot?.dt_start }),
			);
		}
	}, [selectedTimeslot, dispatch]);

	useEffect(() => {
		const slotsInterval = setInterval(() => {
			getSlotsByDate(new Date());
		}, 30_000);

		return () => clearInterval(slotsInterval);
		// eslint-disable-next-line
	}, []);

	return {
		timeslots,
		ref,
		isLoadingTimeslots,
		error,
		openSlotsList,
		closeSlotsList,
		scrollToRight,
		scrollToLeft,
		enableSlotUpdatesHandler,
		selectSlot,
	};
};
