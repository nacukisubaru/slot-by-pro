import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { getTimeslots } from './timeslotsThunk'
import { mappingTimeslots } from '../lib/helpers/mappingTimeslots';
import { changeOpenFieldByHour, changeSelectedFieldBySlotTime } from '../lib/helpers/changeFields';
import { Timeslot, TimeslotMapItem, TimeslotState } from './types';

const initialState: TimeslotState = {
    timeslots: [],
    timeslotsMap: [],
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
        minuteEndSlot: 0
    },
    openedTimeslots: [],
    lastTimeUsed: new Date(),
    loading: false,
    error: null,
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
        selectTimeslot: (state, action: PayloadAction<{ slot: TimeslotMapItem }>) => {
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

                state.timeslotsMap = timeslotsMap;
                state.timeslots = action.payload;
                
                state.loading = false;
                state.error = null;
            })
            .addCase(getTimeslots.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? null;
            }),
})

export const timeslotsReducer = timeslotsSlice.reducer;
export const { openSlots, closeSlots, selectTimeslot, setTimeslotsState, setTimeslotsMapState } = timeslotsSlice.actions;