import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosGet, thunkAxiosPost } from 'shared/api/thunkQuery'
import { Timeslot, TimeslotsParams, TimeslotsBookingParams, BookingSlot } from './types';
import { mockData } from './mock';

export const getTimeslots = createAsyncThunk<Timeslot[], TimeslotsParams>(
    'getTimeslots',
    async(params: TimeslotsParams, {rejectWithValue}) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockData;
        }
        
        return thunkAxiosGet({path: '/api/v1/slots', params, rejectWithValue});
    }
);

export const getBookingTimeslots = createAsyncThunk<BookingSlot[], TimeslotsBookingParams>(
    'getBookingTimeslots',
    async(params: TimeslotsBookingParams, {rejectWithValue}) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockData;
        }
        
        return thunkAxiosPost({path: '/api/v1/slots', params, rejectWithValue});
    }
);