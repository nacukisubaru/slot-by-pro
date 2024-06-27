import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosGet } from 'shared/api/thunkQuery'
import { Timeslot, TimeslotsParams } from './types';

export const getTimeslots = createAsyncThunk<Timeslot[], TimeslotsParams>(
    '/api/v1/slots',
    async(params: TimeslotsParams, {rejectWithValue}) => {
        return thunkAxiosGet({path: '/api/v1/slots', params, rejectWithValue});
    }
);