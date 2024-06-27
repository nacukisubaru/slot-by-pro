import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosGet } from 'shared/api/thunkQuery'

export const getHallmapResources = createAsyncThunk<HallmapResources>(
    '/api/v1/slots',
    async(_, {rejectWithValue}) => {
        const resources = await thunkAxiosGet({path: '/api/v1/resources', rejectWithValue});
        const resourceTypes = await thunkAxiosGet({path: '/api/v1/resourcetypes', rejectWithValue});
        const layoutItems = await thunkAxiosGet({path: '/api/v1/layoutitems', rejectWithValue});

        return {resources, resourceTypes, layoutItems};
    }
);