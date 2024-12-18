import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { getTimeslots, getBookingTimeslots } from './timeslotsThunk';
import { mappingTimeslots } from '../lib/helpers/mapping/mappingTimeslots';
import { changeOpenFieldByHour } from '../lib/helpers/changeFields/changeFields';
import {
	BookingSlot,
	Timeslot,
	TimeslotMapItem,
	TimeslotsMap,
	TimeslotState,
} from './types';
import {
	createTimesOptions,
	executeActionByCurrentTimeSlot,
	extractBookingTimes,
	isCurrentDateSlotDate,
} from '../lib/helpers/timeslotDateTIme/timeslotDate';
import { CustomError } from 'shared/api';
import { getTimeslotByHours, getTimeslotByMinutesRange } from '../lib/helpers/find/findTimeslots';
import { isSameDay } from 'date-fns';

const initialState: TimeslotState = {
	timeslots: [],
	timeslotsMap: [],
	bookingTimes: [],
	timesOptions: [],
	selectedTimeslot: null,
	openedTimeslots: [],
	lastTimeUsed: new Date(),
	loading: true,
	error: null,
	loadingBookingSlots: true,
	errorBookingSlots: null,
	selectedDate: new Date(),
};

const timeslotsSlice = createSlice({
	name: 'timeslots',
	initialState,
	reducers: {
		openSlots: (
			state,
			action: PayloadAction<{ hours: string; isAuto?: boolean }>,
		) => {
			const hours = action.payload.hours;
			const slots = getTimeslotByHours(state.timeslotsMap, hours);

			if (slots && slots.length && !slots[0].is_open) {
				const changedSlots = changeOpenFieldByHour(
					state.timeslotsMap,
					hours,
					true,
				);
				state.openedTimeslots = changedSlots;
				if (!action.payload.isAuto) {
					state.lastTimeUsed = new Date();
				}
			}
		},
		setOpenedSlotsByHours: (
			state,
			action: PayloadAction<{ hours: string }>,
		) => {
			const hours = action.payload.hours;
			if (hours) {
				const slots = getTimeslotByHours(
					state.timeslotsMap,
					action.payload.hours,
				);
				if (slots) {
					state.openedTimeslots = slots;
				}
			}
		},
		closeSlots: (state, action: PayloadAction<{ hours: string }>) => {
			const hours = action.payload.hours;
			changeOpenFieldByHour(state.timeslotsMap, hours, false);
		},
		toSelectTimeslot: (
			state,
			action: PayloadAction<{
				slot: TimeslotMapItem;
				resetIfSlotMatches?: boolean;
			}>,
		) => {
			const slot = action.payload.slot;

			if (
				state.selectedTimeslot?.dt_start === slot.dt_start &&
				action.payload.resetIfSlotMatches
			) {
				state.selectedTimeslot = null;
			} else {
				state.selectedTimeslot = slot;
			}

			state.lastTimeUsed = new Date();
		},
		setTimeslotsState(state, action) {
			state.timeslots = action.payload;
		},
		setTimeslotsMapState(state, action) {
			state.timeslotsMap = action.payload;
		},
		setSelectedDate(state, action) {
			state.selectedDate = action.payload;
		},
		setSeletedTimeslot(
			state,
			action: PayloadAction<{ slot: TimeslotMapItem }>,
		) {
			state.selectedTimeslot = action.payload.slot;
		},
	},
	extraReducers: builder =>
		builder
			.addCase(getTimeslots.pending, state => {
				if (!state.timeslots.length) {
					state.loading = true;
				}
				state.error = null;
			})
			.addCase(
				getTimeslots.fulfilled,
				(state, action: PayloadAction<Timeslot[]>) => {
					const timeslots = action.payload;
					const timeslotsMap = mappingTimeslots(timeslots);

					state.timesOptions = createTimesOptions(timeslots);

					state.timeslotsMap = timeslotsMap;
					state.timeslots = action.payload;

					const hours = state.selectedTimeslot ? new Date(state.selectedTimeslot?.dt_start).getHours().toString() : new Date().getHours().toString();

					
					if (isCurrentDateSlotDate(timeslots[0])) {
						executeActionByCurrentTimeSlot(
							timeslotsMap as TimeslotsMap,
							(slot: TimeslotMapItem) => {

								const changedSlots = changeOpenFieldByHour(
									state.timeslotsMap,
									`0${hours}`.slice(-2),
									true,
								);

								state.selectedTimeslot = state.selectedTimeslot || slot;

								state.openedTimeslots = changedSlots;

								if (state.selectedTimeslot) {
									const date = new Date(state.selectedDate);
									const slotDate = new Date(state.selectedTimeslot?.dt_start)

									date.setHours(slotDate.getUTCHours());
									date.setMinutes(slotDate.getUTCMinutes());

									if (!isSameDay(state.selectedDate, new Date(state.selectedTimeslot.dt_start))) {
										const findedSlot = getTimeslotByMinutesRange(changedSlots, date)
										if (findedSlot) {
											state.selectedTimeslot = findedSlot;
										}
									}
								}
							},
							hours
						);

					} else {
						const hours = state.selectedTimeslot ? new Date(state.selectedTimeslot?.dt_start).getHours().toString() : new Date().getHours().toString();
						const changedSlots = changeOpenFieldByHour(
							state.timeslotsMap,
							`0${hours}`.slice(-2),
							true,
						);

						if (state.selectedTimeslot) {
							const date = new Date(state.selectedDate);
							const slotDate = new Date(state.selectedTimeslot?.dt_start)

							date.setHours(slotDate.getUTCHours());
							date.setMinutes(slotDate.getUTCMinutes());

							if (!isSameDay(state.selectedDate, new Date(state.selectedTimeslot.dt_start))) {
								const findedSlot = getTimeslotByMinutesRange(changedSlots, date)
								if (findedSlot) {
									state.selectedTimeslot = findedSlot;
								}
							}
						}

						state.openedTimeslots = changedSlots;
					}

					state.loading = false;
					state.error = null;
				},
			)
			.addCase(getTimeslots.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as CustomError;
			})

			.addCase(getBookingTimeslots.pending, state => {
				state.loadingBookingSlots = true;
				state.errorBookingSlots = null;
			})
			.addCase(
				getBookingTimeslots.fulfilled,
				(state, action: PayloadAction<BookingSlot[]>) => {
					const timeslots = action.payload;
					state.bookingTimes = extractBookingTimes(timeslots);

					state.loadingBookingSlots = false;
					state.errorBookingSlots = null;
				},
			)
			.addCase(getBookingTimeslots.rejected, (state, action) => {
				state.loadingBookingSlots = false;
				state.errorBookingSlots = action.payload ?? null;
			}),
});

export const timeslotsReducer = timeslotsSlice.reducer;
export const {
	openSlots,
	closeSlots,
	toSelectTimeslot,
	setSeletedTimeslot,
	setTimeslotsState,
	setTimeslotsMapState,
	setOpenedSlotsByHours,
	setSelectedDate,
} = timeslotsSlice.actions;
