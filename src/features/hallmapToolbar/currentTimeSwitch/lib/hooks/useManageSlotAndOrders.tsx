import {
	getTimeslotByHours,
	getTimeslotByMinutesRange,
	isCurrentDateSlotDate,
	openSlots,
	scrollToSlot,
	selectTimeslots,
	selectTimeslotsMap,
	toSelectTimeslot,
} from 'entities/toolbar/timeslots';
import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { getOrdersByDateTime } from 'entities/orders';
import { getResourcesState } from 'entities/hallmap';

type SetCurrentSlotAndGetOrdersProps = {
	hours: string;
	fetchOrders?: boolean;
	fetchResources?: boolean;
	day?: Date;
};

export const useManageSlotAndOrders = () => {
	const dispatch = useAppDispatch();
	const timeslotsMap = useAppSelector(selectTimeslotsMap);
	const timeslots = useAppSelector(selectTimeslots);

	const scrollByHours = (hours: string) => {
		scrollToSlot(hours);
	};

	const checkCurrentDateSlotDate = useCallback(() => {
		if (timeslots.length) {
			return isCurrentDateSlotDate(timeslots[0]);
		}
	}, [timeslots]);

	const setCurrentSlotAndGetOrders = useCallback(
		async ({
			hours,
			fetchOrders,
			fetchResources,
			day,
		}: SetCurrentSlotAndGetOrdersProps) => {
			const openedTimeslots = getTimeslotByHours(timeslotsMap, hours);
			if (openedTimeslots) {
				const findedSlot = getTimeslotByMinutesRange(
					openedTimeslots,
					day || new Date(),
				);

				if (findedSlot) {
					const dt_start = findedSlot.dt_start;
					dispatch(
						toSelectTimeslot({
							slot: findedSlot,
						}),
					);
					if (fetchOrders) {
						dispatch(
							getOrdersByDateTime({
								dt_start,
								status: 'appointed',
							}),
						);
					}

					if (fetchResources) {
						dispatch(
							getResourcesState({ dt_requested: dt_start })
						);
					}
				}
			}
		},
		[dispatch, timeslotsMap],
	);

	const openSlotsAndScrollTimeline = useCallback(
		async ({
			hours,
			fetchOrders,
			fetchResources,
			day,
		}: SetCurrentSlotAndGetOrdersProps) => {
			if (checkCurrentDateSlotDate()) {
				await dispatch(openSlots({ hours, isAuto: true }));
				await setCurrentSlotAndGetOrders({ hours, fetchOrders, fetchResources, day });
				scrollByHours(hours);
			}
		},
		[dispatch, setCurrentSlotAndGetOrders, checkCurrentDateSlotDate],
	);

	return {
		openSlotsAndScrollTimeline,
		setCurrentSlotAndGetOrders,
		checkCurrentDateSlotDate,
		scrollByHours,
	};
};
