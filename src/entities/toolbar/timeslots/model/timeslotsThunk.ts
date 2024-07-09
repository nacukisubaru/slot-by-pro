import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosGet } from 'shared/api/thunkQuery'
import { Timeslot, TimeslotsParams } from './types';
import { mockData } from './mock';

export const getTimeslots = createAsyncThunk<Timeslot[], TimeslotsParams>(
    '/api/v1/slots',
    async(params: TimeslotsParams, {rejectWithValue}) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockData;
        }
        
        return thunkAxiosGet({path: '/api/v1/slots', params, rejectWithValue});
    }
);