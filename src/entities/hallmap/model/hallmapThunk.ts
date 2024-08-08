import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosRequest } from 'shared/api'
import {
    HallmapResources, LayoutItem, LayoutItemResponce,
    Resource, ResourceResponce,
    ResourcesFree, ResourcesFreeParams,
    ResourcesState, ResourcesStateParams,
    ResourceType, ResourceTypeResponce
} from './types';
import { TNext } from 'shared/types';
import { mockHallmapResources } from './mock';

export const getHallmapResources = createAsyncThunk<HallmapResources>(
    '/api/v1/resources',
    async (_, { rejectWithValue }) => {
        if (import.meta.env.VITE_MOCK_DATA_INSTEAD_QUERIES) {
            return mockHallmapResources;
        }

        let next: TNext = '';
        const resources: Resource[] = [];
        const resourceTypes: ResourceType[] = [];
        const layoutItems: LayoutItem[] = [];

        do {
            const resourcesResponse: ResourceResponce = await thunkAxiosRequest({ path: `/api/v1/resources?next=${next}`, rejectWithValue });
            const resourceTypesResponse: ResourceTypeResponce = await thunkAxiosRequest({ path: `/api/v1/resourcetypes?next=${next}`, rejectWithValue });
            const layoutItemsResponse: LayoutItemResponce = await thunkAxiosRequest({ path: `/api/v1/layoutitems?next=${next}`, rejectWithValue });

            if (resourcesResponse.results.length) {
                resources.push(...resourcesResponse.results);
            }

            if (resourceTypesResponse.results.length) {
                resourceTypes.push(...resourceTypesResponse.results);
            }

            if (layoutItemsResponse.results.length) {
                layoutItems.push(...layoutItemsResponse.results);
            }

            next = resourcesResponse.next || resourceTypesResponse.next || layoutItemsResponse.next;

            if (next) {
                const url = new URL(next);
                next = url.searchParams.get('page');
            }
        } while (next);

        return {
            resources,
            resourceTypes,
            layoutItems
        };
    }
);

export const getResourcesState = createAsyncThunk<ResourcesState[], ResourcesStateParams>(
    'getResourcesState',
    async (params, { rejectWithValue }) => {
        return await thunkAxiosRequest({
            method: 'post', 
            path: `/api/v1/resources/state`, 
            params, 
            rejectWithValue 
        });
    }
);

export const getResourcesFree = createAsyncThunk<ResourcesFree[], ResourcesFreeParams>(
    'getResourcesFree',
    async (params, { rejectWithValue }) => {
        return await thunkAxiosRequest({
            method: 'post',
            path: `/api/v1/resources/free`, 
            params, 
            rejectWithValue 
        });
    }
);