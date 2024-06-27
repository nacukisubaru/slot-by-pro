import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosGet } from 'shared/api/thunkQuery'

export const getHallmapResources = createAsyncThunk<HallmapResources>(
    '/api/v1/resources',
    async(_, {rejectWithValue}) => {
        const resources: ResourceResponce = await thunkAxiosGet({path: '/api/v1/resources', rejectWithValue});
        const resourceTypes: ResourceTypeResponce = await thunkAxiosGet({path: '/api/v1/resourcetypes', rejectWithValue});
        const layoutItems: LayoutItemResponce = await thunkAxiosGet({path: '/api/v1/layoutitems', rejectWithValue});

        return {
            resources: resources.results, 
            resourceTypes: resourceTypes.results, 
            layoutItems: layoutItems.results
        };
    }
);