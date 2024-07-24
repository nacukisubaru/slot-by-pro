import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosGet, thunkAxiosPost } from 'shared/api/thunkQuery'
import { HallmapResources, LayoutItem, LayoutItemResponce, Resource, ResourceResponce, ResourcesState, ResourcesStateParams, ResourceType, ResourceTypeResponce } from './types';
import { TNext } from 'shared/types';

export const getHallmapResources = createAsyncThunk<HallmapResources>(
    '/api/v1/resources',
    async (_, { rejectWithValue }) => {
        let next: TNext = '';
        const resources: Resource[] = [];
        const resourceTypes: ResourceType[] = [];
        const layoutItems: LayoutItem[] = [];

        do {
            const resourcesResponse: ResourceResponce = await thunkAxiosGet({ path: `/api/v1/resources?next=${next}`, rejectWithValue });
            const resourceTypesResponse: ResourceTypeResponce = await thunkAxiosGet({ path: `/api/v1/resourcetypes?next=${next}`, rejectWithValue });
            const layoutItemsResponse: LayoutItemResponce = await thunkAxiosGet({ path: `/api/v1/layoutitems?next=${next}`, rejectWithValue });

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

export const getPlaces = createAsyncThunk(
    '/api/v1/places',
    async (_, { rejectWithValue }) => {
       return await thunkAxiosGet({ path: `/api/v1/places`, rejectWithValue });
    }
);

export const getResourcesState = createAsyncThunk<ResourcesState[], ResourcesStateParams>(
    '/api/v1/resources/state',
    async (params, { rejectWithValue }) => {
       return await thunkAxiosPost({ path: `/api/v1/resources/state`, params, rejectWithValue });
    }
);