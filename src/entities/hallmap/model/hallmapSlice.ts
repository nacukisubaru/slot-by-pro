import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getHallmapResources } from './hallmapThunk';
import { mapResourcesHallmap } from '../lib/mappingHallmapResources';
import { HallmapResources, HallmapState } from './types';

const initialState: HallmapState = {
    resources: [],
    resourceTypes: [],
    layoutItems: [],
    hallmapTables: [],
    places: [],
    loading: false,
    error: null
};

const hallmapSlice = createSlice({
    name: 'resources',
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        
        builder
        .addCase(getHallmapResources.pending, (state) => {
            state.loading = true;
            state.error = null;
        }).
        addCase(getHallmapResources.fulfilled, (state, action: PayloadAction<HallmapResources>) => {
            
            state.resources = action.payload.resources;
            state.resourceTypes = action.payload.resourceTypes;
            state.layoutItems = action.payload.layoutItems;
            state.places = action.payload.places;

            const hallmapTables = mapResourcesHallmap({
                resources: state.resources,
                resourceTypes: state.resourceTypes,
                layoutItems: state.layoutItems
            });

            if (hallmapTables) {
                state.hallmapTables = hallmapTables;
            }

            state.loading = false;
        })  
        .addCase(getHallmapResources.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload ?? null;
        })
          // .addCase(getPlaces.fulfilled, (state, action) => {
        //     state.places = action.payload.results;
        // })
    }
});

export const { actions, reducer } = hallmapSlice;
export const hallmapReducer = reducer;
export const { } = actions;