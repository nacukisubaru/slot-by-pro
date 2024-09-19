import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { getTimeslots, getBookingTimeslots } from './timeslotsThunk';
import { mappingTimeslots } from '../lib/helpers/mapping/mappingTimeslots';
import {
	changeOpenFieldByHour,
	changeSelectedFieldBySlotTime,
} from '../lib/helpers/changeFields/changeFields';
import { BookingSlot, Timeslot, TimeslotMapItem, TimeslotState } from './types';
import {
	createTimesOptions,
	extractBookingTimes,
} from '../lib/helpers/timeslotDateTIme/timeslotDate';
import { CustomError } from 'shared/api';
import { getTimeslotByHours } from '../lib/helpers/find/findTimeslots';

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
				state.selectedTimeslot = null;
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
			action: PayloadAction<{ slot: TimeslotMapItem }>,
		) => {
			const slot = action.payload.slot;
			let selected = true;
			if (slot.selected) {
				selected = false;
			}

			if (slot.is_open) {
				changeSelectedFieldBySlotTime(
					state.timeslotsMap,
					slot,
					state.selectedTimeslot,
					selected,
				);

				state.selectedTimeslot = slot;
				if (slot.selected) {
					state.selectedTimeslot = null;
				}
				state.lastTimeUsed = new Date();
			}
		},
		setTimeslotsState(state, action) {
			state.timeslots = action.payload;
		},
		setTimeslotsMapState(state, action) {
			state.timeslotsMap = action.payload;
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
				state.loading = true;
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
					
					state.selectedTimeslot = null;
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
} = timeslotsSlice.actions;
