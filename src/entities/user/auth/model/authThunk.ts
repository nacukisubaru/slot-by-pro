import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosPost } from 'shared/api/thunkQuery'
import { IAuthResponse, IUserCredentials } from './types'

export const authorize = createAsyncThunk<IAuthResponse, IUserCredentials>(
    '/api/token/',
    async(userCredentials: IUserCredentials, {rejectWithValue}) => {
        return thunkAxiosPost({path: '/api/token/', params: userCredentials, isApi: false, rejectWithValue});
    }
);