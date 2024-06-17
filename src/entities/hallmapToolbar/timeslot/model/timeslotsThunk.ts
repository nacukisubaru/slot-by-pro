import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosGet } from 'shared/api/thunkQuery'

export const getTimeslots = createAsyncThunk<TimeslotsResponse, TimeslotsParams>(
    '/api/v1/slots',
    async(params: TimeslotsParams, {rejectWithValue}) => {
        return thunkAxiosGet('/api/v1/slots', params, true, rejectWithValue);
    }
);