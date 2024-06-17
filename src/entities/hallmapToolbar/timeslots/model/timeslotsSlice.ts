import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { getTimeslots } from './timeslotsThunk'

const initialState: TimeslotState = {
    timeslots: [],
    loading: false,
    error: null,
}

const timeslotsSlice = createSlice({
    name: 'timeslots',
    initialState,
    reducers: {},
    extraReducers: (builder) =>
        builder
            .addCase(getTimeslots.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getTimeslots.fulfilled, (state, action: PayloadAction<TimeslotsResponse>) => {
                state.timeslots = action.payload.timeslots;
                state.loading = false;
                state.error = null;
            })
            .addCase(getTimeslots.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? null;
            }),
})

export default timeslotsSlice.reducer