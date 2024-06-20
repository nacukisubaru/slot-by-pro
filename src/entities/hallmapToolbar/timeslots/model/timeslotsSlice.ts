import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { getTimeslots } from './timeslotsThunk'
import { mappingTimeslots } from '../lib/helpers/mappingTimeslots';
import { changeOpenFieldByHour, changeSelectedFieldBySlotTime } from '../lib/helpers/changeFields';

const initialState: TimeslotState = {
    timeslots: [],
    timeslotsMap: [],
    loading: false,
    error: null,
}

const timeslotsSlice = createSlice({
    name: 'timeslots',
    initialState,
    reducers: {
        openSlots: (state, action: PayloadAction<{hour: number}>) => {
            const hour = action.payload.hour;
            const newTimeslots = changeOpenFieldByHour(state.timeslotsMap, hour, true);
            if (newTimeslots) {
                state.timeslotsMap = newTimeslots;
            }
        },
        closeSlots: (state, action: PayloadAction<{hour: number}>) => {
            const hour = action.payload.hour;
            const newTimeslots = changeOpenFieldByHour(state.timeslotsMap, hour, false);
            state.timeslotsMap = newTimeslots;
        },
        selectTimeslot: (state, action: PayloadAction<{slot: TimeslotMapItem}>) => {
            const slot = action.payload.slot;
            const slotDate = new Date(slot.dt_start);

            let selected = true;
            if (slot.selected) {
                selected = false;
            }

            if (slot.is_open) {
                const newTimeslots = changeSelectedFieldBySlotTime(
                    state.timeslotsMap, 
                    slotDate,
                    selected
                );

                if (newTimeslots) {
                    state.timeslotsMap = newTimeslots;
                }
            }
        }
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
export const {openSlots, closeSlots, selectTimeslot} = timeslotsSlice.actions;