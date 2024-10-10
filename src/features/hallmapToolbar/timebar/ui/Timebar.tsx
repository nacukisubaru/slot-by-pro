import {
	getTimeslotIndexByHours,
	openSlots,
	selectOpenedTimeslots,
	selectSelectedTimeslot,
	selectTimeslotsMap,
	TimeslotMapItem,
	toSelectTimeslot,
} from 'entities/toolbar/timeslots';
import { FC, useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import { ArrowLeftIconButton } from 'shared/ui/buttons/iconButtons/arrowLeftIconButton';
import { ArrowRightIconButton } from 'shared/ui/buttons/iconButtons/arrowRightIconButton';
import { Container, TimeText } from './styles';
import { formatTime } from 'shared/lib/time';
import { subHours } from 'date-fns';
import { getOrdersByDateTime, selectOrderBookingData } from 'entities/orders';
import { useDebounceCallback } from 'shared/lib/debounce';

export const Timebar: FC = () => {
	const selectedTimeslot = useAppSelector(selectSelectedTimeslot);
	const slots = useAppSelector(selectOpenedTimeslots);
	const timeslots = useAppSelector(selectTimeslotsMap);
	const [selectedSlotIndex, setSelectedSlotIndex] = useState(0);
	const dispatch = useAppDispatch();
	const timebarInit = useRef(false);
	const bookingData = useAppSelector(selectOrderBookingData);

	const previousSlot = () => {
		if (selectedSlotIndex - 1 < 0) {
			const currentSlot = slots[selectedSlotIndex];
			if (currentSlot && currentSlot.dt_start) {
				let slotDate = new Date(currentSlot.dt_start);
				slotDate = subHours(slotDate, 1);
				const formatedTime = formatTime({ day: slotDate });

				if (formatedTime) {
					const { hours } = formatedTime;

					const slotIndex = getTimeslotIndexByHours(timeslots, hours);
					if (slotIndex > -1 && timeslots[slotIndex]) {
						dispatch(openSlots({ hours }));
						setSelectedSlotIndex(slots.length - 1);
						const prevSlots = timeslots[slotIndex][1];
						dispatch(
							toSelectTimeslot({
								slot: {
									...prevSlots[prevSlots.length - 1],
								},
							}),
						);
					}

					return;
				}
			}
		} else {
			const slotsForSelect = slots[selectedSlotIndex - 1];
			if (slotsForSelect) {
				dispatch(
					toSelectTimeslot({
						slot: {
							...slots[selectedSlotIndex - 1],
						},
					}),
				);
			}
		}

		setSelectedSlotIndex(prevIndex => Math.max(prevIndex - 1, 0));
	};

	const nextSlot = () => {
		if (selectedSlotIndex + 1 === slots.length) {
			const currentSlot = slots[selectedSlotIndex];
			if (currentSlot && currentSlot.dt_end) {
				const formatedTime = formatTime({ time: currentSlot.dt_end });

				if (formatedTime && timeslots.length) {
					const { hours } = formatedTime;

					const slotIndex = getTimeslotIndexByHours(timeslots, hours);
					const lastTimeslotsIndex = timeslots.length - 1;
					const lastTimeslots = timeslots[lastTimeslotsIndex];
					const lastTimeslot =
						timeslots[lastTimeslotsIndex][lastTimeslots.length - 1];

					if (slotIndex !== lastTimeslot && timeslots[slotIndex]) {
						dispatch(openSlots({ hours }));
						setSelectedSlotIndex(0);

						const nextSlots = timeslots[slotIndex][1];
						dispatch(
							toSelectTimeslot({
								slot: { ...nextSlots[0] },
							}),
						);
					}

					return;
				}
			}
		} else {
			const slotsForSelect = slots[selectedSlotIndex + 1];
			if (slotsForSelect) {
				dispatch(
					toSelectTimeslot({
						slot: {
							...slots[selectedSlotIndex + 1],
						},
					}),
				);
			}
		}

		setSelectedSlotIndex(prevIndex =>
			Math.min(prevIndex + 1, slots.length - 1),
		);
	};

	const getOrderByDate = useCallback(
		(timeslot: TimeslotMapItem) => {
			dispatch(
				getOrdersByDateTime({
					dt_start: timeslot.dt_start,
					status: 'appointed',
				}),
			);
		},
		[dispatch],
	);

	const debounceGetOrders = useDebounceCallback(getOrderByDate, 300);

	const setSelectedSlot = useCallback(
		(selectedTimeslot: TimeslotMapItem) => {
			if (
				selectedTimeslot &&
				selectedTimeslot.dt_start &&
				!bookingData.dt_start
			) {
				const index = slots.findIndex(
					item => item.dt_start === selectedTimeslot.dt_start,
				);
				if (index != -1) {
					debounceGetOrders(slots[index]);
					setSelectedSlotIndex(index);
				} else {
					setSelectedSlotIndex(0);
				}
			}
		},
		[slots, debounceGetOrders, bookingData],
	);

	useEffect(() => {
		if (selectedTimeslot && timebarInit.current) {
			setSelectedSlot(selectedTimeslot);
		}
		timebarInit.current = true;
	}, [selectedTimeslot, timebarInit, setSelectedSlot]);

	if (!slots.length) {
		return null;
	}

	return (
		<Container>
			<ArrowLeftIconButton onClick={previousSlot} />

			<TimeText>{slots[selectedSlotIndex]?.time}</TimeText>

			<ArrowRightIconButton onClick={nextSlot} />
		</Container>
	);
};
