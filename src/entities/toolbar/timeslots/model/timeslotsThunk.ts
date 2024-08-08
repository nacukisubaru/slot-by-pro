import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosRequest } from 'shared/api'
import { Timeslot, TimeslotsParams, TimeslotsBookingParams, BookingSlot } from './types';
import { mockData } from './mock';

export const getTimeslots = createAsyncThunk<Timeslot[], TimeslotsParams>(
    'getTimeslots',
    async(params: TimeslotsParams, {rejectWithValue}) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockData;
        }
        
        return thunkAxiosRequest({path: '/api/v1/slots', params, rejectWithValue});
    }
);

export const getBookingTimeslots = createAsyncThunk<BookingSlot[], TimeslotsBookingParams>(
    'getBookingTimeslots',
    async(params: TimeslotsBookingParams, {rejectWithValue}) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockData;
        }
        
        return thunkAxiosRequest({
            method: 'post',
            path: '/api/v1/slots', 
            params, 
            rejectWithValue
        });
    }
);