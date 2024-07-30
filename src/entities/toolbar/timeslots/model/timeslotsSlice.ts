import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { getTimeslots, getBookingTimeslots } from './timeslotsThunk'
import { mappingTimeslots } from '../lib/helpers/mappingTimeslots';
import { changeOpenFieldByHour, changeSelectedFieldBySlotTime } from '../lib/helpers/changeFields';
import { BookingSlot, Timeslot, TimeslotMapItem, TimeslotState } from './types';
import { createTimesOptions, extractBookingTimes } from '../lib/helpers/timeslotDate';

const initialState: TimeslotState = {
    timeslots: [],
    timeslotsMap: [],
    bookingTimes: [],
    timesOptions: [],
    selectedTimeslot: {
        time: '',
        is_open: false,
        color: '#80ED76',
        selected: false,
        dt_start: '',
        dt_end: '',
        max_capacity: 0,
        max_excess: 0,
        booked: 0,
        vacancies: 0,
        is_overbooked: false,
        minuteBeginSlot: 0,
        minuteEndSlot: 0,
        base_duration: 0,
        min_duration: 0
    },
    openedTimeslots: [],
    lastTimeUsed: new Date(),
    loading: true,
    error: null,
    loadingBookingSlots: true,
    errorBookingSlots: null
}

const timeslotsSlice = createSlice({
    name: 'timeslots',
    initialState,
    reducers: {
        openSlots: (state, action: PayloadAction<{ hours: string, isAuto?: boolean }>) => {
            const hours = action.payload.hours;
            const changedSlots = changeOpenFieldByHour(state.timeslotsMap, hours, true);
            state.openedTimeslots = changedSlots;
            if (!action.payload.isAuto) {
                state.lastTimeUsed = new Date();
            }
        },
        closeSlots: (state, action: PayloadAction<{ hours: string }>) => {
            const hours = action.payload.hours;
            changeOpenFieldByHour(state.timeslotsMap, hours, false);
        },
        toSelectTimeslot: (state, action: PayloadAction<{ slot: TimeslotMapItem }>) => {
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
                    selected
                );
                state.selectedTimeslot = slot;
                state.lastTimeUsed = new Date();
            }
        },
        setTimeslotsState(state, action) {
            state.timeslots = action.payload;
        },
        setTimeslotsMapState(state, action) {
            state.timeslotsMap = action.payload;
        },
    },
    extraReducers: (builder) =>
        builder
            .addCase(getTimeslots.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getTimeslots.fulfilled, (state, action: PayloadAction<Timeslot[]>) => {
                const timeslots = action.payload;
                const timeslotsMap = mappingTimeslots(timeslots);
                
                state.timesOptions = createTimesOptions(timeslots);
                
                state.timeslotsMap = timeslotsMap;
                state.timeslots = action.payload;
                
                state.loading = false;
                state.error = null;
            })
            .addCase(getTimeslots.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? null;
            })


            .addCase(getBookingTimeslots.pending, (state) => {
                state.loadingBookingSlots = true;
                state.errorBookingSlots = null;
            })
            .addCase(getBookingTimeslots.fulfilled, (state, action: PayloadAction<BookingSlot[]>) => {
                const timeslots = action.payload;
                state.bookingTimes = extractBookingTimes(timeslots);
             
                state.loadingBookingSlots = false;
                state.errorBookingSlots = null;
            })
            .addCase(getBookingTimeslots.rejected, (state, action) => {
                state.loadingBookingSlots = false;
                state.errorBookingSlots = action.payload ?? null;
            }),
})

export const timeslotsReducer = timeslotsSlice.reducer;
export const { openSlots, closeSlots, toSelectTimeslot, setTimeslotsState, setTimeslotsMapState } = timeslotsSlice.actions;