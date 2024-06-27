import { createAsyncThunk } from '@reduxjs/toolkit'
import { thunkAxiosGet } from 'shared/api/thunkQuery'

export const getHallmapResources = createAsyncThunk<HallmapResources>(
    '/api/v1/resources',
    async (_, { rejectWithValue }) => {
        let next: TNext = '';
        let resources: Resource[] = [];
        let resourceTypes: ResourceType[] = [];
        let layoutItems: LayoutItem[] = [];

        do {
            const resourcesResponse: ResourceResponce = await thunkAxiosGet({ path: `/api/v1/resources?next=${next}`, rejectWithValue });
            const resourceTypesResponse: ResourceTypeResponce = await thunkAxiosGet({ path: `/api/v1/resourcetypes?next=${next}`, rejectWithValue });
            const layoutItemsResponse: LayoutItemResponce = await thunkAxiosGet({ path: `/api/v1/layoutitems?next=${next}`, rejectWithValue });

            resources.push(...resourcesResponse.results);
            resourceTypes.push(...resourceTypesResponse.results);
            layoutItems.push(...layoutItemsResponse.results);

            next = resourcesResponse.next || resourceTypesResponse.next || layoutItemsResponse.next;
            
            if (next) {
                const url = new URL(next);
                next = url.searchParams.get('page');
            }
        } while (next);

        console.log({
            resources,
            resourceTypes,
            layoutItems,
        })

        return {
            resources,
            resourceTypes,
            layoutItems,
        };
    }
);
